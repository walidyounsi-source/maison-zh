import { test, expect, devices } from '@playwright/test';
import { knowledge } from '../lib/knowledge';
import { reply } from '../lib/faq';
import { capacityMessage, estimate, type Formula } from '../lib/catalog';

test('capacités et prix déterministes',()=>{
  for(const [event,min,max] of [['corporate',1,500],['wedding',1,300],['chef',10,null],['private',1,null]] as const) {
    expect(capacityMessage(event,min)).toBe('');
    if(max){expect(capacityMessage(event,max)).toBe('');expect(capacityMessage(event,max+1)).toContain(String(max));}
  }
  expect(capacityMessage('chef',9)).toContain('10');
  expect(capacityMessage('private',600)).toBe('');
  for(const [guests,central,plate] of [[20,900,1100],[50,2250,2750],[100,4500,5500],[150,6750,8250],[200,9000,11000]]) {
    for(const [formula,value] of [['plat-central',central],['a-l-assiette',plate]] as [Formula,number][])
      expect(estimate('corporate',formula,guests,true)?.cents).toBe(value*100);
  }
  expect(estimate('chef','plat-central',10,true)).toBeNull();
  expect(estimate('wedding','a-l-assiette',301,true)).toBeNull();
  expect(estimate('corporate','a-l-assiette',50,false)).toBeNull();
});
test('base de connaissances et réponses contextualisées',()=>{
  expect(new Set(knowledge.map(item=>item.id)).size).toBe(knowledge.length);
  expect(knowledge.length).toBeGreaterThanOrEqual(150);
  expect(reply('Prévoyez-vous un bon de commande ?')).toContain('procédure');
  expect(reply('Proposez-vous une pavlova aux fruits rouges ?')).toContain('carte provisoire');
  expect(reply('Combien pour 100 personnes ?', ['Nous organisons un cocktail professionnel'])).toContain('4');
  expect(reply('Nous sommes 520 invités', ['Nous organisons un événement professionnel'])).toContain('500');
});
test('accueil, navigation, galerie et carnet',async({page},info)=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{name:/L’art de recevoir/})).toBeVisible();
  expect(await page.locator('main img').first().evaluate((img:HTMLImageElement)=>img.complete && img.naturalWidth>0)).toBe(true);
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  if(process.env.MAISON_CAPTURES) await page.screenshot({path:process.env.MAISON_CAPTURES+'/accueil-'+info.project.name+'.png',fullPage:true});
  if(info.project.name==='mobile')await page.getByText('Menu',{exact:true}).click();
  await page.getByRole('navigation',{name:info.project.name==='mobile'?'Navigation mobile':'Navigation principale'}).getByRole('link',{name:'Réalisations'}).click();
  await page.getByRole('button',{name:'Entreprises',exact:true}).click();
  await page.getByRole('button',{name:'Enregistrer Le cocktail'}).click();
  await page.getByRole('link',{name:'Ouvrir mon carnet'}).click();
  await page.getByLabel('Votre note').fill('Ambiance souhaitée');
  await page.reload();
  await expect(page.getByLabel('Votre note')).toHaveValue('Ambiance souhaitée');
  await page.getByRole('link',{name:'Joindre le carnet au devis'}).click();
  await expect(page.getByLabel('Joindre mon carnet')).toBeChecked();
});
test('carte, simulateur et conciergerie',async({page},info)=>{
  await page.goto('/la-carte/a-l-assiette');
  await page.getByLabel('Rechercher un plat').fill('Pavlova');
  await expect(page.getByText('Pavlova aux fruits rouges')).toBeVisible();
  await page.getByRole('link',{name:'Estimer ma réception'}).click();
  await expect(page.getByText(/5\s500\s€/)).toBeVisible();
  await page.getByLabel('Simuler un kit vaisselle').check();
  await expect(page.getByText(/Hypothèse kit vaisselle séparée.*150/)).toBeVisible();
  await page.getByLabel('Type d’événement').selectOption('chef');
  await expect(page.getByText('Chef à domicile sur devis.')).toBeVisible();
  if(process.env.MAISON_CAPTURES) await page.screenshot({path:process.env.MAISON_CAPTURES+'/estimation-'+info.project.name+'.png',fullPage:true});
  await page.getByRole('button',{name:/Ouvrir la conciergerie/}).click();
  await page.getByLabel('Votre question').fill('Allergie sévère, est-ce garanti ?');
  await page.getByRole('button',{name:'Poser la question'}).click();
  await expect(page.getByRole('log')).toContainText('vérification humaine');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
});
test('demandes, accès et persistance',async({page,request,browser},info)=>{
  const fixture={kind:'reservation',profile:'Particulier',event:'wedding',date:'2027-04-04',city:'Paris',adults:100,formula:'plat-central',firstName:'QA',lastName:'Exemple',email:`qa-${info.project.name}@example.test`,privacy:true};
  expect((await request.post('/api/demandes',{data:{...fixture,date:''}})).status()).toBe(422);
  expect((await request.post('/api/demandes',{data:fixture,headers:{origin:'https://example.test'}})).status()).toBe(403);
  const created=await request.post('/api/demandes',{data:fixture});
  expect(created.status()).toBe(201);
  const {reference}=await created.json();
  expect((await request.get('/admin')).status()).toBe(401);
  const admin=await browser.newContext({...devices[info.project.name==='mobile'?'Pixel 7':'Desktop Chrome'],httpCredentials:{username:'qa-local',password:'fixture-only-1234567890'}});
  try {
    const view=await admin.newPage();
    await view.goto('http://127.0.0.1:3100/admin');
    await view.getByText(new RegExp(reference)).click();
    const record=view.locator('details').filter({hasText:reference});
    await expect(record.locator('pre').filter({hasText:'450000'})).toBeVisible();
    await record.getByLabel('Notes internes').fill('Vérification locale');
    await record.getByLabel('Statut de la demande',{exact:true}).selectOption('En cours de validation');
    await record.getByRole('button',{name:'Enregistrer',exact:true}).click();
    await expect(view.getByText(new RegExp(reference+'.*En cours de validation'))).toBeVisible();
    if(process.env.MAISON_CAPTURES) await view.screenshot({path:process.env.MAISON_CAPTURES+'/gestion-'+info.project.name+'.png',fullPage:true});
    const csv=await admin.request.get('http://127.0.0.1:3100/admin/export');
    expect(await csv.text()).toContain(reference);
    const date=info.project.name==='mobile'?'2027-05-04':'2027-06-04';
    await view.getByLabel('Date',{exact:true}).fill(date);
    await view.getByRole('button',{name:'Bloquer'}).click();
    await expect(view.getByText(date,{exact:true})).toBeVisible();
    expect((await request.post('/api/demandes',{data:{...fixture,date}})).status()).toBe(409);
  } finally {await admin.close();}
  await page.goto('/devis?event=corporate');
  await page.getByLabel('Votre profil').selectOption('Entreprise');
  await page.getByLabel('Ville').fill('Paris');
  await page.getByLabel('Adultes').fill('45');
  await page.getByLabel('Prénom').fill('QA');
  await page.getByLabel('Nom',{exact:true}).fill('Exemple');
  await page.getByLabel('E-mail',{exact:true}).fill(`express-${info.project.name}@example.test`);
  await page.getByLabel(/J’ai lu les informations/).check();
  await page.getByRole('button',{name:'Enregistrer ma demande'}).click();
  await expect(page.getByRole('heading',{name:'Demande enregistrée'})).toBeVisible();
});
test('configuration détaillée et récapitulatif',async({page},info)=>{
  await page.goto('/creer-mon-evenement');
  const next=()=>page.getByRole('button',{name:'Continuer'}).click();
  await page.getByLabel('Votre profil').selectOption('Particulier');
  await next();
  await page.getByLabel('Type d’événement').selectOption('wedding');
  await next();
  await page.getByLabel('Ville').fill('Paris');
  await next();
  await page.getByLabel('Adultes').fill('100');
  await next();
  await page.getByLabel('Formule envisagée').selectOption('a-l-assiette');
  await next();
  await page.getByLabel('Fondant au chocolat').check();
  await next(); await next(); await next(); await next(); await next();
  await page.getByLabel('Prénom').fill('QA');
  await page.getByLabel('Nom',{exact:true}).fill('Exemple');
  await page.getByLabel('E-mail',{exact:true}).fill(`detail-${info.project.name}@example.test`);
  await next();
  await expect(page.getByText('Fondant au chocolat',{exact:true})).toBeVisible();
  if(process.env.MAISON_CAPTURES) await page.screenshot({path:process.env.MAISON_CAPTURES+'/recapitulatif-'+info.project.name+'.png',fullPage:true});
  await page.getByLabel(/J’ai lu les informations/).check();
  await page.getByRole('button',{name:'Enregistrer ma demande'}).click();
  await expect(page.getByRole('heading',{name:'Demande enregistrée'})).toBeVisible();
});
test('pages publiques et vues de recette',async({page},info)=>{
  const failures:string[]=[];
  page.on('pageerror',error=>failures.push(error.message));
  const folder=process.env.MAISON_CAPTURES;
  const capture=async (name:string)=>{
    if(folder){await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:`${folder}/${name}-${info.project.name}.png`,fullPage:true});}
  };
  for(const path of ['/la-maison','/entreprises','/evenements-prives','/prestations/chef-a-domicile','/prestations/gastronomie-marocaine','/la-carte','/creer-mon-evenement','/reservation','/realisations','/mon-carnet','/faq','/contact','/mentions-legales','/politique-de-confidentialite','/prestations/mariages','/collections','/prestations','/la-carte/plat-central']){
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.getByRole('heading',{level:1})).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
    if(path==='/la-carte')await page.getByText('Comparer les deux formules').click();
    if(!['/faq','/contact','/mentions-legales','/politique-de-confidentialite','/prestations/mariages','/collections','/prestations','/la-carte/plat-central'].includes(path))await capture(path.split('/').pop()!);
  }
  await page.goto('/');
  if(info.project.name==='mobile'){
    await page.getByText('Menu',{exact:true}).click();
    await capture('navigation');
    await page.getByText('Menu',{exact:true}).click();
    await page.getByRole('button',{name:/Ouvrir la conciergerie/}).click();
    await capture('conciergerie');
  }
  expect(failures).toEqual([]);
});

test('reel lisible, pause et préférence de mouvement réduit',async({page},info)=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const videoRequests:string[]=[];
  page.on('request',req=>{if(req.url().endsWith('.mp4')) videoRequests.push(req.url());});
  await page.goto('/');
  await expect(page.locator('.hero-media video')).toHaveCount(0);
  expect(videoRequests).toHaveLength(0);
  await page.getByRole('button',{name:'Lire le reel'}).click();
  await expect(page.getByRole('button',{name:'Mettre le reel en pause'})).toBeVisible();
  expect(await page.locator('.hero-media video').evaluate((video:HTMLVideoElement)=>({
    width:video.videoWidth,height:video.videoHeight,muted:video.muted,playing:!video.paused,
  }))).toEqual({width:720,height:1280,muted:true,playing:true});
  if(process.env.MAISON_CAPTURES) await page.locator('.hero').screenshot({path:process.env.MAISON_CAPTURES+'/reel-'+info.project.name+'.png'});
  await page.getByRole('button',{name:'Mettre le reel en pause'}).click();
  await expect(page.getByRole('button',{name:'Lire le reel'})).toBeVisible();
});

test('CTA professionnel et particulier, révision et création de dossiers',async({page,request},info)=>{
  expect((await request.get('/api/health')).status()).toBe(200);
  for(const professional of [true,false]){
    await page.goto(professional?'/entreprises':'/prestations/mariages');
    await page.getByRole('link',{name:professional?'Demander un devis professionnel':'Imaginer notre réception'}).click();
    await expect(page.getByRole('heading',{level:1})).toHaveText(professional?'Donnons vie à votre événement professionnel.':'Imaginons votre réception.');
    const form=page.locator('form.request');
    if(professional){
      await form.getByLabel('Société').fill('Maison test');
      await form.getByLabel('Format professionnel souhaité').selectOption('cocktail');
    }else{
      await expect(form.getByLabel('Type d’événement')).toHaveValue('wedding');
      await expect(form.getByLabel('Société')).toHaveCount(0);
    }
    await form.getByLabel('Ville').fill('Paris');
    await form.getByLabel('Adultes').fill('50');
    await form.getByLabel('Prénom').fill('Camille');
    await form.getByLabel('Nom',{exact:true}).fill('Exemple');
    await form.getByLabel('E-mail',{exact:true}).fill(`contact-${info.project.name}-${Number(professional)}@example.test`);
    await form.getByRole('button',{name:'Vérifier ma demande'}).click();
    await expect(form.getByRole('heading',{name:'Vérifiez votre demande'})).toBeVisible();
    await form.getByRole('button',{name:'Modifier'}).click();
    await expect(form.getByLabel('Adultes')).toHaveValue('50');
    await form.getByRole('button',{name:'Vérifier ma demande'}).click();
    await form.getByLabel(/J’ai lu les informations/).check();
    const response=page.waitForResponse(resp=>resp.url().endsWith('/api/demandes')&&resp.request().method()==='POST');
    await form.getByRole('button',{name:'Enregistrer ma demande'}).click();
    expect((await response).status()).toBe(201);
    await expect(page.getByRole('heading',{name:'Demande enregistrée'})).toBeVisible();
  }
});

test('inspiration annotée et date de réservation transférées',async({page})=>{
  await page.goto('/realisations');
  await page.getByRole('button',{name:/Voir en détail · Le buffet fleuri/}).click();
  const dialog=page.getByRole('dialog',{name:'Le buffet fleuri'});
  await dialog.getByLabel('Ce qui vous inspire').fill('Fleurs blanches et présentoirs');
  await dialog.getByRole('link',{name:'Créer une demande avec cette inspiration'}).click();
  await expect(page.getByLabel('Joindre mon carnet')).toBeChecked();
  await page.getByRole('button',{name:/Ouvrir la conciergerie/}).click();
  await page.getByLabel('Votre question').fill('Une réservation pour un mariage le 18 juin 2027 pour 80 invités ?');
  await page.getByRole('button',{name:'Poser la question'}).click();
  await page.getByRole('link',{name:'Préparer une demande pour cette date'}).click();
  await expect(page.getByLabel('Date souhaitée')).toHaveValue('2027-06-18');
  await expect(page.getByLabel('Type d’événement')).toHaveValue('wedding');
  await expect(page.getByLabel('Adultes')).toHaveValue('80');
});
