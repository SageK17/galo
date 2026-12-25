// Lesinhoud: Europees Portugees (Portugal), uitleg in het Nederlands.
// Eén regel per woord of zin:  Portugees | Nederlands | uitspraak | weetje
// " / " scheidt gelijkwaardige vormen (meestal man / vrouw). HOOFDLETTERS in de uitspraak = klemtoon.
const UNITS = [
{ k:'basis', t:'Hallo en dank je', s:'Begroeten, bedanken en afscheid nemen',
  les:[
  ['Begroeten',`
Olá|Hallo|o-LA
Bom dia|Goedemorgen|bõ DIE-a|Dit zeg je tot de lunch.
Boa tarde|Goedemiddag|BOO-a TAR-d'|Vanaf de lunch tot het donker wordt.
Boa noite|Goedenavond|BOO-a NOJ-t'|Betekent ook 'goedenacht'.
Tudo bem?|Alles goed?|TOE-doe BÃJ|Je antwoordt gewoon: 'Tudo bem!'
Tchau|Doei|TSJAU`],
  ['Beleefd zijn',`
Obrigado / Obrigada|Dank je wel|o-brie-GA-doe|Een man zegt obrigado, een vrouw obrigada. Het gaat om wie het zégt.
De nada|Graag gedaan|d' NA-da
Por favor|Alsjeblieft (als je iets vraagt)|poer fa-VOOR
Desculpa|Sorry|d'sj-KOEL-pa|Tegen iemand die je met 'u' aanspreekt: desculpe.
Sim|Ja|sĩ
Não|Nee|nãu|Betekent ook 'niet'.`],
  ['Hoe gaat het?',`
Como estás?|Hoe gaat het met je?|KOO-moe SJTASJ
Estou bem|Het gaat goed met mij|sjtoo BÃJ
E tu?|En jij?|ie TOE
Muito bem|Heel goed|MOEJ-toe BÃJ
Mais ou menos|Gaat wel|majz oo MEE-noesj|Letterlijk: 'meer of min'.
Com licença|Pardon, mag ik erlangs?|kõ lie-SẼ-sa`],
  ['Afscheid nemen',`
Adeus|Tot ziens|a-DEE-oesj
Até logo|Tot straks|a-TÈ LO-goe
Até amanhã|Tot morgen|a-TÈ a-ma-NJÃ
Até domingo|Tot zondag|a-TÈ doe-MĨ-goe
Bom fim de semana|Fijn weekend|bõ FĨ d' s'-MA-na
Boa semana|Fijne week|BOO-a s'-MA-na`]],
  gids:`<p><b>Slik klinkers in.</b> In Portugal hoor je een <i>e</i> zonder klemtoon bijna niet. <i>Boa tarde</i> klinkt als “boo-a tard”.</p>
<p><b>De s wordt sj.</b> Aan het eind van een woord klinkt de <i>s</i> in Portugal als “sj”: <i>estás</i> → “sjtasj”.</p>
<p><b>Neusklanken.</b> Bij <i>ã</i>, <i>õ</i>, <i>-m</i> en <i>-n</i> gaat de lucht door je neus, zoals in het Franse “bon”. Je spreekt de m of n zelf niet uit.</p>
<p><b>Obrigado of obrigada?</b> Dat hangt af van jezelf: een man zegt altijd <i>obrigado</i>, een vrouw altijd <i>obrigada</i>.</p>`,
  dlg:{t:'Bij de deur', wie:'Marta', l:[
    ['a','Olá, bom dia!','Hallo, goedemorgen!'],
    ['j','Bom dia! Como estás?','Goedemorgen! Hoe gaat het met je?'],
    ['a','Estou bem, e tu?','Het gaat goed met mij, en jij?'],
    ['j','Muito bem, obrigado.','Heel goed, dank je wel.'],
    ['a','Até domingo!','Tot zondag!'],
    ['j','Até domingo, tchau!','Tot zondag, doei!']]}},

{ k:'kennis', t:'Kennismaken', s:'Je naam, waar je vandaan komt en om hulp vragen',
  les:[
  ['Je naam',`
Como te chamas?|Hoe heet je?|KOO-moe t' SJA-masj
Chamo-me Ana|Ik heet Ana|SJA-moe-m' A-na|In Portugal komt 'me' meestal ná het werkwoord.
Qual é o teu nome?|Wat is je naam?|kwal È oe TEE-oe NOO-m'
Muito prazer|Aangenaam|MOEJ-toe pra-ZEER
Igualmente|Insgelijks|ie-gwal-MẼ-t'
Quem és tu?|Wie ben jij?|kãj ÈSJ toe`],
  ['Waar kom je vandaan?',`
De onde és?|Waar kom je vandaan?|DÕ-d' ÈSJ
Sou da Holanda|Ik kom uit Nederland|soo da o-LÃ-da|Officieel: 'dos Países Baixos'. Bijna iedereen zegt Holanda.
Sou da Bélgica|Ik kom uit België|soo da BÈL-zjie-ka
Sou de Portugal|Ik kom uit Portugal|soo d' poer-toe-GAL
Onde moras?|Waar woon je?|Õ-d' MO-rasj
Moro aqui perto|Ik woon hier in de buurt|MO-roe a-KIE PÈR-toe`],
  ['Talen',`
Falo holandês|Ik spreek Nederlands|FA-loe o-lã-DEESJ|Officieel: 'neerlandês'. Bijna iedereen zegt holandês.
Falas inglês?|Spreek je Engels?|FA-laz ĩ-GLEESJ
Falo um pouco de português|Ik spreek een beetje Portugees|FA-loe ũ POO-koe d' poer-toe-GEESJ
Estou a aprender português|Ik ben Portugees aan het leren|sjtoo a a-prẽ-DEER poer-toe-GEESJ|'Estar a' + werkwoord = nu bezig zijn met iets.
Não percebo|Ik begrijp het niet|nãu p'r-SEE-boe
Podes repetir?|Kun je dat herhalen?|PO-d'sj r'-p'-TIER`],
  ['Hulp vragen',`
Mais devagar, por favor|Langzamer, alsjeblieft|majzj d'-va-GAR poer fa-VOOR
Como se diz isto?|Hoe zeg je dit?|KOO-moe s' diez IESJ-toe
O que significa?|Wat betekent het?|oe k' sieg-nie-FIE-ka
Não sei|Ik weet het niet|nãu SEJ
Percebes?|Begrijp je het?|p'r-SÈ-b'sj
Claro|Natuurlijk|KLA-roe`]],
  gids:`<p><b>Tu of você?</b> In Portugal zeg je <i>tu</i> tegen vrienden, familie en leeftijdsgenoten. Tegen een pastor of een ouder iemand gebruik je <i>o senhor</i> (meneer) of <i>a senhora</i> (mevrouw).</p>
<p>Ook <i>você</i> betekent “jij” of “u”, maar in Portugal kan het afstandelijk klinken. Zeg zelf dus liever <i>tu</i>.</p>
<table><tr><th>Portugees</th><th>Nederlands</th></tr><tr><td>Tu falas</td><td>Jij spreekt</td></tr><tr><td>Chamo-me Ana</td><td>Ik heet Ana</td></tr><tr><td>Estou a aprender</td><td>Ik ben aan het leren</td></tr></table>
<p><b>Ik, jij, hij zijn vaak onnodig.</b> <i>Falo</i> betekent al “ik spreek”. <i>Eu falo</i> zeg je alleen met nadruk.</p>`,
  dlg:{t:'Nieuwe mensen', wie:'Tiago', l:[
    ['a','Olá! Como te chamas?','Hallo! Hoe heet je?'],
    ['j','Chamo-me Ana. E tu?','Ik heet Ana. En jij?'],
    ['a','Eu sou o Tiago. Muito prazer!','Ik ben Tiago. Aangenaam!'],
    ['j','Igualmente. De onde és?','Insgelijks. Waar kom je vandaan?'],
    ['a','Sou de Portugal. Falas português?','Ik kom uit Portugal. Spreek je Portugees?'],
    ['j','Falo um pouco. Mais devagar, por favor.','Ik spreek een beetje. Langzamer, alsjeblieft.']]}},

{ k:'welkom', t:'Welkom in de kerk', s:'Mensen begroeten en je plek vinden', kerk:1,
  les:[
  ['De mensen',`
a igreja|de kerk|a ie-GREJ-zja
o pastor|de pastor|oe pasj-TOOR|Betekent ook 'herder'.
o bispo|de bisschop|oe BIESJ-poe
o obreiro / a obreira|de kerkhelper|oe o-BREJ-roe|Een vrijwilliger die in de kerk dient en mensen opvangt.
o irmão|de broeder, broer|oe ier-MÃU
a irmã|de zuster, zus|a ier-MÃ`],
  ['Elkaar begroeten',`
Bem-vindo / Bem-vinda|Welkom|bãj-VĨ-doe|Bem-vindo tegen een man, bem-vinda tegen een vrouw.
Deus te abençoe|God zegene je|DEE-oesj t' a-bẽ-SOO-'|Je antwoordt vaak: 'Amém!'
Amém|Amen|a-MÃJ
A paz do Senhor|De vrede van de Heer|a PAZJ doe s'-NJOOR|Een begroeting tussen gelovigen.
Graças a Deus|God zij dank|GRA-saz a DEE-oesj
É a minha primeira vez aqui|Dit is mijn eerste keer hier|È a MIE-nja prie-MEJ-ra veez a-KIE`],
  ['Binnen',`
a reunião|de dienst, de bijeenkomst|a rie-oe-nie-ÃU
o altar|het altaar|oe al-TAR
a Bíblia|de Bijbel|a BIE-blie-a
a porta|de deur|a POR-ta
a cadeira|de stoel|a ka-DEJ-ra
Este lugar está livre?|Is deze plaats vrij?|EESJ-t' loe-GAR sjta LIE-vr'`],
  ['Praktische vragen',`
A que horas começa a reunião?|Hoe laat begint de dienst?|a k' O-rasj koe-MÈ-sa a rie-oe-nie-ÃU
Começa às dez horas|Het begint om tien uur|koe-MÈ-sa azj DÈZ O-rasj
Posso ajudar?|Kan ik helpen?|PO-soe a-zjoe-DAR
Posso sentar-me aqui?|Mag ik hier zitten?|PO-soe sẽ-TAR-m' a-KIE
Vens no domingo?|Kom je zondag?|vãjzj noe doe-MĨ-goe
Até à próxima reunião|Tot de volgende dienst|a-TÈ a PRO-sie-ma rie-oe-nie-ÃU`]],
  gids:`<p><b>O en a zijn lidwoorden.</b> Mannelijke woorden krijgen <i>o</i> (o pastor), vrouwelijke <i>a</i> (a igreja). Leer het lidwoord altijd meteen mee.</p>
<table><tr><th></th><th>de / het</th><th>een</th></tr><tr><td>mannelijk</td><td>o altar</td><td>um altar</td></tr><tr><td>vrouwelijk</td><td>a porta</td><td>uma porta</td></tr><tr><td>meervoud</td><td>os, as</td><td>uns, umas</td></tr></table>
<p><b>Samentrekkingen.</b> Kleine woordjes smelten samen: <i>de + o = do</i>, <i>em + o = no</i>, <i>a + a = à</i>. Zo wordt “van de Heer” <i>do Senhor</i>.</p>
<p><b>Reunião</b> is letterlijk “vergadering”, maar in de kerk is het gewoon de dienst. Je hoort ook <i>culto</i>.</p>`,
  dlg:{t:'Je eerste dienst', wie:'Obreira Lúcia', l:[
    ['a','Bom dia, bem-vindo à igreja!','Goedemorgen, welkom in de kerk!'],
    ['j','Obrigado. É a minha primeira vez aqui.','Dank je wel. Dit is mijn eerste keer hier.'],
    ['a','Que bom! Posso ajudar?','Wat fijn! Kan ik helpen?'],
    ['j','A que horas começa a reunião?','Hoe laat begint de dienst?'],
    ['a','Começa às dez horas.','Het begint om tien uur.'],
    ['j','Posso sentar-me aqui?','Mag ik hier zitten?'],
    ['a','Claro! Deus te abençoe.','Natuurlijk! God zegene je.'],
    ['j','Amém!','Amen!']]}},

{ k:'zijn', t:'Zijn en hebben', s:'Ser, estar en ter: de drie belangrijkste werkwoorden',
  les:[
  ['Wie je bent (ser)',`
Sou cristão / Sou cristã|Ik ben christen|soo kriesj-TÃU
És muito simpático / És muito simpática|Je bent heel aardig|èzj MOEJ-toe sĩ-PA-tie-koe
Ela é minha amiga|Zij is mijn vriendin|È-la è MIE-nja a-MIE-ga
Somos amigos|Wij zijn vrienden|SOO-moez a-MIE-goesj
Eles são jovens|Zij zijn jong|EE-l'sj sãu ZJO-vãjsj
É verdade|Het is waar|è v'r-DA-d'`],
  ['Hoe of waar je bent (estar)',`
Estou aqui|Ik ben hier|sjtoo a-KIE
Onde estás?|Waar ben je?|Õ-d' SJTASJ
Ele está em casa|Hij is thuis|EE-l' sjta ãj KA-za
Estamos prontos|Wij zijn klaar|SJTA-moesj PRÕ-toesj
Estou cansado / Estou cansada|Ik ben moe|sjtoo kã-SA-doe
Está frio hoje|Het is koud vandaag|sjta FRIE-oe OO-zj'`],
  ['Hebben (ter)',`
Tenho tempo|Ik heb tijd|TAJ-njoe TẼ-poe
Tens uma Bíblia?|Heb je een Bijbel?|tãjz OE-ma BIE-blie-a
Ela tem dois filhos|Zij heeft twee kinderen|È-la tãj dojsj FIE-ljoesj
Temos de ir|We moeten gaan|TEE-moezj d' IER|'Ter de' betekent 'moeten'. Je hoort ook 'temos que ir'.
Tenho fome|Ik heb honger|TAJ-njoe FO-m'
Tenho sede|Ik heb dorst|TAJ-njoe SEE-d'`],
  ['Vraagwoorden',`
Quem?|Wie?|kãj
O quê?|Wat?|oe KEE
Onde?|Waar?|Õ-d'
Quando?|Wanneer?|KWÃ-doe
Porquê?|Waarom?|poer-KEE|'Porque' zonder accent betekent 'omdat'.
Quanto custa?|Hoeveel kost het?|KWÃ-toe KOESJ-ta`]],
  gids:`<p>Het Portugees heeft twee woorden voor “zijn”. <b>Ser</b> is voor wat iets <i>is</i>: naam, afkomst, karakter, geloof. <b>Estar</b> is voor hoe of waar iets <i>nu</i> is: gevoel, plaats, weer.</p>
<table><tr><th></th><th>ser</th><th>estar</th><th>ter</th></tr><tr><td>eu (ik)</td><td>sou</td><td>estou</td><td>tenho</td></tr><tr><td>tu (jij)</td><td>és</td><td>estás</td><td>tens</td></tr><tr><td>ele, ela</td><td>é</td><td>está</td><td>tem</td></tr><tr><td>nós (wij)</td><td>somos</td><td>estamos</td><td>temos</td></tr><tr><td>eles, elas</td><td>são</td><td>estão</td><td>têm</td></tr></table>
<p>Ezelsbruggetje: <i>Sou cristão</i> blijft zo, <i>estou cansado</i> gaat na een nacht slapen over.</p>
<p>Bij <i>você</i> gebruik je de vorm van hij/zij: <i>você é, você está, você tem</i>.</p>`,
  dlg:{t:'Waar ben je?', wie:'Rita', l:[
    ['a','Olá! Onde estás?','Hallo! Waar ben je?'],
    ['j','Estou em casa. Estou cansado.','Ik ben thuis. Ik ben moe.'],
    ['a','Tens tempo hoje?','Heb je vandaag tijd?'],
    ['j','Sim, tenho tempo. Porquê?','Ja, ik heb tijd. Waarom?'],
    ['a','Temos de ir à igreja!','We moeten naar de kerk gaan!'],
    ['j','É verdade! Quando?','Het is waar! Wanneer?']]}},

{ k:'bidden', t:'Bidden', s:'Gebedswoorden en het Onzevader', kerk:1,
  les:[
  ['Woorden van geloof',`
a oração|het gebed|a o-ra-SÃU
a fé|het geloof|a FÈ
o Espírito Santo|de Heilige Geest|oe SJPIE-rie-toe SÃ-toe
Jesus|Jezus|zj'-ZOESJ
o Senhor|de Heer|oe s'-NJOOR|Met kleine letter: 'meneer' of 'u'.
a bênção|de zegen|a BẼ-sãu`],
  ['Samen bidden',`
Vamos orar|Laten we bidden|VA-moez o-RAR
Ora por mim|Bid voor mij|O-ra poer MĨ
Vou orar por ti|Ik zal voor je bidden|voo o-RAR poer TIE
Fecha os olhos|Sluit je ogen|FEE-sja oez O-ljoesj|Tegen een groep: 'Fechem os olhos'.
Meu Deus|Mijn God|MEE-oe DEE-oesj
Em nome de Jesus|In de naam van Jezus|ãj NOO-m' d' zj'-ZOESJ`],
  ['Onzevader, deel 1',`
Pai nosso, que estás nos céus|Onze Vader, die in de hemel bent|paj NO-soe k' SJTAZJ noesj SÈ-oesj
santificado seja o teu nome|laat uw naam geheiligd worden|sã-tie-fie-KA-doe SEE-zja oe TEE-oe NOO-m'
venha o teu reino|laat uw koninkrijk komen|VEE-nja oe TEE-oe REJ-noe
seja feita a tua vontade|laat uw wil gedaan worden|SEE-zja FEJ-ta a TOE-a võ-TA-d'
assim na terra como no céu|op de aarde zoals in de hemel|a-SĨ na TÈ-ra KOO-moe noe SÈ-oe`],
  ['Onzevader, deel 2',`
o pão nosso de cada dia nos dá hoje|geef ons vandaag ons dagelijks brood|oe pãu NO-soe d' KA-da DIE-a noezj da OO-zj'
perdoa-nos as nossas dívidas|vergeef ons onze schulden|p'r-DOO-a-noez azj NO-sazj DIE-vie-dasj|Je hoort ook 'ofensas' in plaats van 'dívidas'.
como nós perdoamos aos nossos devedores|zoals wij onze schuldenaren vergeven|KOO-moe nosj p'r-doe-A-moez auzj NO-soezj d'-v'-DOO-r'sj
não nos deixes cair em tentação|laat ons niet in verleiding vallen|nãu noezj DEJ-sj'sj ka-IER ãj tẽ-ta-SÃU
mas livra-nos do mal|maar verlos ons van het kwaad|masj LIE-vra-noezj doe MAL`]],
  gids:`<p><b>Orar en rezar</b> betekenen allebei bidden. In evangelische kerken zeg je <i>orar</i>. <i>Rezar</i> is vooral katholiek.</p>
<p><b>Het Onzevader</b> kent meerdere vertalingen. De regels in deze les volgen de bekende protestantse tekst (Mateus 6), dus een enkel woord kan in jouw kerk anders zijn.</p>
<p><b>Tegen God zeg je tu:</b> <i>o teu nome, a tua vontade</i>. Je hoort ook <i>o Senhor</i>.</p>
<table><tr><th></th><th>mannelijk</th><th>vrouwelijk</th></tr><tr><td>mijn</td><td>o meu</td><td>a minha</td></tr><tr><td>jouw</td><td>o teu</td><td>a tua</td></tr><tr><td>ons, onze</td><td>o nosso</td><td>a nossa</td></tr></table>`,
  dlg:{t:'Bid je voor mij?', wie:'Obreiro Paulo', l:[
    ['a','Olá, irmão. Tudo bem?','Hallo, broeder. Alles goed?'],
    ['j','Mais ou menos. Ora por mim, por favor.','Gaat wel. Bid voor mij, alsjeblieft.'],
    ['a','Claro! Vamos orar. Fecha os olhos.','Natuurlijk! Laten we bidden. Sluit je ogen.'],
    ['j','Em nome de Jesus, amém.','In de naam van Jezus, amen.'],
    ['a','Deus te abençoe!','God zegene je!'],
    ['j','Obrigado. Vou orar por ti.','Dank je wel. Ik zal voor je bidden.']]}},

{ k:'familie', t:'Familie en mensen', s:'Over je familie vertellen',
  les:[
  ['Het gezin',`
a mãe|de moeder|a MÃJ
o pai|de vader|oe PAJ
o filho|de zoon|oe FIE-ljoe
a filha|de dochter|a FIE-lja
os pais|de ouders|oesj PAJSJ
a família|de familie|a fa-MIE-lie-a`],
  ['Meer familie',`
a avó|de oma|a a-VO|Open o, zoals in 'bot'.
o avô|de opa|oe a-VOO|Gesloten o, zoals in 'boot'.
o marido|de man, echtgenoot|oe ma-RIE-doe
a mulher|de vrouw|a moe-LJÈR
o primo|de neef|oe PRIE-moe|De zoon van je oom of tante. De zoon van je broer of zus is 'o sobrinho'.
a tia|de tante|a TIE-a`],
  ['Mensen',`
o rapaz|de jongen|oe ra-PASJ
a rapariga|het meisje|a ra-pa-RIE-ga
a criança|het kind|a krie-Ã-sa
o amigo|de vriend|oe a-MIE-goe
o bebé|de baby|oe bè-BÈ
as pessoas|de mensen|asj p'-SOO-asj`],
  ['Vertellen en vragen',`
Tens irmãos?|Heb je broers of zussen?|tãjz ier-MÃUSJ
Tenho um irmão e uma irmã|Ik heb een broer en een zus|TAJ-njoe ũ ier-MÃU ie OE-ma ier-MÃ
Quantos anos tens?|Hoe oud ben je?|KWÃ-toez A-noesj TÃJSJ
Tenho vinte anos|Ik ben twintig jaar|TAJ-njoe VĨ-t' A-noesj|In het Portugees 'heb' je jaren.
És casado? / És casada?|Ben je getrouwd?|èsj ka-ZA-doe
Esta é a minha mãe|Dit is mijn moeder|ÈSJ-ta è a MIE-nja MÃJ`]],
  gids:`<p><b>Mijn, jouw, zijn.</b> In Portugal zet je er een lidwoord voor: <i>a minha mãe</i> (letterlijk “de mijn moeder”).</p>
<p><b>Meervoud.</b> Meestal komt er een <i>s</i> bij: <i>amigo → amigos</i>. Woorden op <i>-ão</i> veranderen vaak: <i>oração → orações</i>, maar <i>irmão → irmãos</i>.</p>
<p><b>Os pais</b> zijn je ouders. Een gemengde groep krijgt altijd de mannelijke vorm: <i>os irmãos</i> kan broers én zussen zijn.</p>`,
  dlg:{t:'Dit is mijn moeder', wie:'Inês', l:[
    ['a','Quem é ela?','Wie is zij?'],
    ['j','Esta é a minha mãe.','Dit is mijn moeder.'],
    ['a','Muito prazer! Tens irmãos?','Aangenaam! Heb je broers of zussen?'],
    ['j','Sim, tenho um irmão e uma irmã.','Ja, ik heb een broer en een zus.'],
    ['a','Quantos anos tens?','Hoe oud ben je?'],
    ['j','Tenho vinte anos. E tu?','Ik ben twintig jaar. En jij?']]}},

{ k:'getal', t:'Getallen en tijd', s:'Tellen, dagen van de week en klokkijken',
  les:[
  ['Een tot zes',`
um / uma|een|ũ
dois / duas|twee|dojsj|Dois bij mannelijke, duas bij vrouwelijke woorden.
três|drie|treesj
quatro|vier|KWA-troe
cinco|vijf|SĨ-koe
seis|zes|sejsj`],
  ['Zeven en verder',`
sete|zeven|SÈ-t'
oito|acht|OJ-toe
nove|negen|NO-v'
dez|tien|dèsj
vinte|twintig|VĨ-t'
cem|honderd|sãj`],
  ['De week',`
segunda-feira|maandag|s'-GŨ-da FEJ-ra|Letterlijk 'tweede dag': de week begint op zondag.
terça-feira|dinsdag|TEER-sa FEJ-ra
quarta-feira|woensdag|KWAR-ta FEJ-ra
quinta-feira|donderdag|KĨ-ta FEJ-ra
sexta-feira|vrijdag|SEESJ-ta FEJ-ra
o sábado|de zaterdag|oe SA-ba-doe
o domingo|de zondag|oe doe-MĨ-goe`],
  ['Hoe laat?',`
hoje|vandaag|OO-zj'
amanhã|morgen|a-ma-NJÃ
ontem|gisteren|Õ-tãj
agora|nu|a-GO-ra
Que horas são?|Hoe laat is het?|k' O-rasj SÃU
São três horas|Het is drie uur|sãu treez O-rasj
às sete e meia|om half acht|asj SÈ-t' ie MEJ-a|Letterlijk 'zeven en een half'. Dus niet half zeven!`]],
  gids:`<p><b>De dagen zijn genummerd.</b> Zondag is dag één, dus maandag is <i>segunda</i> (tweede), dinsdag <i>terça</i> (derde), enzovoort. In gesprekken laat iedereen <i>-feira</i> weg: <i>Até quarta!</i></p>
<p><b>Klokkijken.</b> <i>São duas horas</i> (het is twee uur), maar <i>É uma hora</i> (het is één uur). Half acht is <i>sete e meia</i>: zeven en een half.</p>
<table><tr><th>Getal</th><th>Portugees</th></tr><tr><td>11, 12, 13</td><td>onze, doze, treze</td></tr><tr><td>14, 15, 16</td><td>catorze, quinze, dezasseis</td></tr><tr><td>17, 18, 19</td><td>dezassete, dezoito, dezanove</td></tr><tr><td>30, 40, 50</td><td>trinta, quarenta, cinquenta</td></tr><tr><td>21</td><td>vinte e um</td></tr></table>`,
  dlg:{t:'Afspreken', wie:'Bruno', l:[
    ['a','Que horas são?','Hoe laat is het?'],
    ['j','São três horas.','Het is drie uur.'],
    ['a','Vens à igreja na quarta-feira?','Kom je woensdag naar de kerk?'],
    ['j','Sim. A que horas?','Ja. Hoe laat?'],
    ['a','Às sete e meia.','Om half acht.'],
    ['j','Está bem. Até quarta-feira!','Oké. Tot woensdag!']]}},

{ k:'dienst', t:'De dienst volgen', s:'Begrijp wat de pastor zegt', kerk:1,
  les:[
  ['Uit de Bijbel',`
a palavra de Deus|het woord van God|a pa-LA-vra d' DEE-oesj
o versículo|het Bijbelvers|oe v'r-SIE-koe-loe
o capítulo|het hoofdstuk|oe ka-PIE-toe-loe
o salmo|de psalm|oe SAL-moe
o Evangelho|het Evangelie|oe ie-vã-ZJÈ-ljoe
a mensagem|de boodschap|a mẽ-SA-zjãj`],
  ['Wat de pastor vraagt',`
Levantem-se|Ga allemaal staan|l'-VÃ-tãj-s'
Sentem-se|Ga allemaal zitten|SẼ-tãj-s'
Abram a Bíblia|Open de Bijbel|A-brãu a BIE-blie-a
Repitam comigo|Zeg mij na|r'-PIE-tãu koe-MIE-goe
Levantem as mãos|Steek jullie handen omhoog|l'-VÃ-tãj azj MÃUSJ
Cantem connosco|Zing met ons mee|KÃ-tãj koe-NOSJ-koe`],
  ['Onderdelen van de dienst',`
o louvor|de lofprijzing|oe loo-VOOR
a oferta|de offergave|a o-FÈR-ta
o dízimo|de tiende|oe DIE-zie-moe
o batismo|de doop|oe ba-TIEZJ-moe
a Santa Ceia|het Heilig Avondmaal|a SÃ-ta SEJ-a
o jejum|het vasten|oe zj'-ZJŨ`],
  ['Bekende Bijbelwoorden',`
O Senhor é o meu pastor|De Heer is mijn herder|oe s'-NJOOR è oe MEE-oe pasj-TOOR|Salmo 23:1
nada me faltará|het zal mij aan niets ontbreken|NA-da m' fal-ta-RA|Salmo 23:1
Deus é amor|God is liefde|DEE-oez è a-MOOR|1 João 4:8
Não temas, porque eu sou contigo|Wees niet bang, want Ik ben met je|nãu TEE-masj POER-k' EE-oe soo kõ-TIE-goe|Isaías 41:10
Tudo posso naquele que me fortalece|Ik kan alles door Hem die mij kracht geeft|TOE-doe PO-soe na-KEE-l' k' m' foer-ta-LÈ-s'|Filipenses 4:13`]],
  gids:`<p><b>Opdrachten aan een groep</b> eindigen meestal op <i>-em</i> of <i>-am</i>: <i>cantem</i> (zing), <i>abram</i> (open), <i>repitam</i> (herhaal). Hoor je zo'n uitgang van de pastor, dan moet je waarschijnlijk iets doen.</p>
<p><b>Een Bijbeltekst opzoeken.</b> <i>João, capítulo três, versículo dezasseis</i> is Johannes 3:16.</p>
<table><tr><th>Portugees</th><th>Bijbelboek</th></tr><tr><td>Génesis</td><td>Genesis</td></tr><tr><td>Êxodo</td><td>Exodus</td></tr><tr><td>Salmos</td><td>Psalmen</td></tr><tr><td>Provérbios</td><td>Spreuken</td></tr><tr><td>Mateus, Marcos</td><td>Matteüs, Marcus</td></tr><tr><td>Lucas, João</td><td>Lucas, Johannes</td></tr><tr><td>Atos</td><td>Handelingen</td></tr><tr><td>Apocalipse</td><td>Openbaring</td></tr></table>
<p><b>Luistertip:</b> pak elke dienst drie woorden die je herkent. Zoek ze thuis op bij Woorden.</p>`,
  dlg:{t:'Tijdens de dienst', wie:'de pastor', l:[
    ['a','A paz do Senhor! Levantem-se, por favor.','De vrede van de Heer! Ga allemaal staan, alsjeblieft.'],
    ['j','Amém!','Amen!'],
    ['a','Abram a Bíblia no Salmo vinte e três.','Open de Bijbel bij Psalm drieëntwintig.'],
    ['j','O Senhor é o meu pastor, nada me faltará.','De Heer is mijn herder, het zal mij aan niets ontbreken.'],
    ['a','Repitam comigo: Deus é amor.','Zeg mij na: God is liefde.'],
    ['j','Deus é amor!','God is liefde!']]}},

{ k:'eten', t:'Eten en drinken', s:'Bestellen, aan tafel en samen eten',
  les:[
  ['Drinken en ontbijt',`
a água|het water|a A-gwa
o pão|het brood|oe PÃU
o café|de koffie|oe ka-FÈ
o leite|de melk|oe LEJ-t'
o sumo|het sap|oe SOE-moe
o chá|de thee|oe SJA`],
  ['Eten',`
a carne|het vlees|a KAR-n'
o peixe|de vis|oe PEJ-sj'
o arroz|de rijst|oe a-ROOSJ
a fruta|het fruit|a FROE-ta
o queijo|de kaas|oe KEJ-zjoe
a maçã|de appel|a ma-SÃ`],
  ['Aan tafel',`
o pequeno-almoço|het ontbijt|oe p'-KEE-noe al-MOO-soe|Letterlijk 'kleine lunch'.
o almoço|de lunch|oe al-MOO-soe
o jantar|het avondeten|oe zjã-TAR
a mesa|de tafel|a MEE-za
a conta|de rekening|a KÕ-ta
delicioso / deliciosa|heerlijk|d'-lie-sie-OO-zoe`],
  ['Bestellen en uitnodigen',`
Queria um café, por favor|Ik wil graag een koffie, alsjeblieft|k'-RIE-a ũ ka-FÈ poer fa-VOOR
O que queres beber?|Wat wil je drinken?|oe k' KÈ-r'zj b'-BEER
Queres comer connosco?|Wil je met ons mee-eten?|KÈ-r'sj koe-MEER koe-NOSJ-koe
Bom apetite!|Eet smakelijk!|bõ a-p'-TIE-t'
Está muito bom|Het is erg lekker|sjta MOEJ-toe BÕ
A conta, se faz favor|De rekening, alstublieft|a KÕ-ta s' FASJ fa-VOOR|'Se faz favor' hoor je overal in Portugal.`]],
  gids:`<p><b>Beleefd bestellen</b> doe je met <i>queria</i> (ik zou willen). <i>Quero</i> (ik wil) klinkt in Portugal wat bot.</p>
<p><b>Koffie in Portugal.</b> Een <i>café</i> is een kleine espresso. Met veel melk in een glas heet het <i>um galão</i>. In Lissabon zeggen mensen ook <i>uma bica</i>.</p>
<p><b>Willen (querer)</b></p>
<table><tr><td>eu quero</td><td>ik wil</td></tr><tr><td>tu queres</td><td>jij wilt</td></tr><tr><td>ele, ela quer</td><td>hij, zij wil</td></tr><tr><td>nós queremos</td><td>wij willen</td></tr><tr><td>eles querem</td><td>zij willen</td></tr></table>`,
  dlg:{t:'Eten na de dienst', wie:'Dona Teresa', l:[
    ['a','Queres comer connosco?','Wil je met ons mee-eten?'],
    ['j','Sim, tenho fome!','Ja, ik heb honger!'],
    ['a','O que queres beber?','Wat wil je drinken?'],
    ['j','Queria um sumo, por favor.','Ik wil graag een sap, alsjeblieft.'],
    ['a','Bom apetite!','Eet smakelijk!'],
    ['j','Obrigado. Está muito bom!','Dank je wel. Het is erg lekker!']]}},

{ k:'doen', t:'Wat doe je?', s:'Veelgebruikte werkwoorden in gewone zinnen',
  les:[
  ['Werkwoorden 1',`
falar|spreken, praten|fa-LAR
trabalhar|werken|tra-ba-LJAR
ouvir|horen, luisteren|oo-VIER
ler|lezen|leer
escrever|schrijven|sjkr'-VEER
aprender|leren|a-prẽ-DEER`],
  ['Werkwoorden 2',`
querer|willen|k'-REER
poder|kunnen, mogen|poe-DEER
ir|gaan|ier
vir|komen|vier
fazer|doen, maken|fa-ZEER
saber|weten|sa-BEER`],
  ['In zinnen',`
Trabalho muito|Ik werk veel|tra-BA-ljoe MOEJ-toe
O que fazes?|Wat doe je?|oe k' FA-z'sj
Vou para casa|Ik ga naar huis|voo PA-ra KA-za
Quero aprender mais|Ik wil meer leren|KÈ-roe a-prẽ-DEER majsj
Podes ajudar-me?|Kun je mij helpen?|PO-d'z a-zjoe-DAR-m'
Gosto de música|Ik hou van muziek|GOSJ-toe d' MOE-zie-ka|Noem je wat je leuk vindt, dan komt er 'de' na gostar.`],
  ['Nu bezig',`
Estou a ler a Bíblia|Ik ben de Bijbel aan het lezen|sjtoo a leer a BIE-blie-a
O que estás a fazer?|Wat ben je aan het doen?|oe k' SJTAZ a fa-ZEER
Estamos a cantar|Wij zijn aan het zingen|SJTA-moez a kã-TAR
Estou a ouvir|Ik ben aan het luisteren|sjtoo a oo-VIER
Vou à igreja todos os domingos|Ik ga elke zondag naar de kerk|voo a ie-GREJ-zja TOO-doez oezj doe-MĨ-goesj
Hoje não posso|Vandaag kan ik niet|OO-zj' nãu PO-soe`]],
  gids:`<p><b>Regelmatige werkwoorden</b> eindigen op <i>-ar</i>, <i>-er</i> of <i>-ir</i>. Haal de uitgang eraf en plak de nieuwe eraan:</p>
<table><tr><th></th><th>falar</th><th>comer</th><th>abrir</th></tr><tr><td>eu</td><td>falo</td><td>como</td><td>abro</td></tr><tr><td>tu</td><td>falas</td><td>comes</td><td>abres</td></tr><tr><td>ele, ela, você</td><td>fala</td><td>come</td><td>abre</td></tr><tr><td>nós</td><td>falamos</td><td>comemos</td><td>abrimos</td></tr><tr><td>eles, vocês</td><td>falam</td><td>comem</td><td>abrem</td></tr></table>
<p><b>Aan het … zijn.</b> Dat zeg je met <i>estar a</i> en het hele werkwoord: <i>estou a falar</i> = ik ben aan het praten.</p>`,
  dlg:{t:'Wat ben je aan het doen?', wie:'Miguel', l:[
    ['a','O que estás a fazer?','Wat ben je aan het doen?'],
    ['j','Estou a ler a Bíblia.','Ik ben de Bijbel aan het lezen.'],
    ['a','Em português?','In het Portugees?'],
    ['j','Sim, quero aprender mais.','Ja, ik wil meer leren.'],
    ['a','Muito bem! Precisas de ajuda?','Heel goed! Heb je hulp nodig?'],
    ['j','Sim. Podes ajudar-me?','Ja. Kun je mij helpen?']]}},

{ k:'geloof', t:'Je geloof delen', s:'Getuigen, bemoedigen en God prijzen', kerk:1,
  les:[
  ['Grote woorden 1',`
o testemunho|het getuigenis|oe t'sj-t'-MOE-njoe
o milagre|het wonder|oe mie-LA-gr'
a paz|de vrede|a PASJ
o amor|de liefde|oe a-MOOR
a esperança|de hoop|a sjp'-RÃ-sa
a salvação|de redding|a sal-va-SÃU`],
  ['Grote woorden 2',`
a alma|de ziel|a AL-ma
o coração|het hart|oe koe-ra-SÃU
o pecado|de zonde|oe p'-KA-doe
o perdão|de vergeving|oe p'r-DÃU
a graça|de genade|a GRA-sa
a vitória|de overwinning|a vie-TO-rie-a`],
  ['Getuigen',`
Eu creio em Deus|Ik geloof in God|EE-oe KREJ-oe ãj DEE-oesj|Je hoort ook 'acredito em Deus'.
Deus é fiel|God is trouw|DEE-oez è fie-ÈL
Deus mudou a minha vida|God heeft mijn leven veranderd|DEE-oezj moe-DOO a MIE-nja VIE-da
Jesus ama-te|Jezus houdt van je|zj'-ZOEZ A-ma-t'
Entrego a minha vida a Deus|Ik geef mijn leven aan God|ẽ-TRÈ-goe a MIE-nja VIE-da a DEE-oesj
Tem fé|Heb geloof|tãj FÈ`],
  ['Bemoedigen',`
Glória a Deus|Eer aan God|GLO-rie-a a DEE-oesj
Aleluia|Halleluja|a-l'-LOE-ja
Deus está contigo|God is met je|DEE-oesj sjta kõ-TIE-goe
Tudo é possível|Alles is mogelijk|TOE-doe è poe-SIE-vèl
Não desistas|Geef niet op|nãu d'-ZIESJ-tasj
Obrigado, Senhor / Obrigada, Senhor|Dank U, Heer|o-brie-GA-doe s'-NJOOR`]],
  gids:`<p><b>Woorden op -ção</b> zijn bijna altijd vrouwelijk en lijken vaak op Nederlandse woorden op -tie of Engelse op -tion: <i>a salvação</i>, <i>a bênção</i>, <i>a tentação</i>. (<i>O coração</i>, het hart, is een uitzondering.)</p>
<p><b>Een kort getuigenis</b> bouw je in drie stappen:</p>
<table><tr><td><b>Vroeger</b></td><td>Antes, eu estava triste.</td></tr><tr><td><b>God</b></td><td>Deus mudou a minha vida.</td></tr><tr><td><b>Nu</b></td><td>Agora tenho paz.</td></tr></table>
<p>Dat betekent: eerder was ik verdrietig, God heeft mijn leven veranderd, nu heb ik vrede.</p>`,
  dlg:{t:'Een getuigenis', wie:'Pastor André', l:[
    ['a','Tens um testemunho?','Heb je een getuigenis?'],
    ['j','Sim. Deus mudou a minha vida.','Ja. God heeft mijn leven veranderd.'],
    ['a','Glória a Deus! E agora?','Eer aan God! En nu?'],
    ['j','Agora tenho paz no coração.','Nu heb ik vrede in mijn hart.'],
    ['a','Aleluia! Tudo é possível.','Halleluja! Alles is mogelijk.'],
    ['j','Amém! Deus é fiel.','Amen! God is trouw.']]}},

{ k:'gevoel', t:'Hoe voel je je?', s:'Gevoelens, gezondheid en iemand steunen',
  les:[
  ['Gevoelens',`
feliz|blij, gelukkig|f'-LIESJ
triste|verdrietig|TRIESJ-t'
cansado / cansada|moe|kã-SA-doe
nervoso / nervosa|zenuwachtig|n'r-VOO-zoe
doente|ziek|doe-Ẽ-t'
calmo / calma|rustig|KAL-moe`],
  ['Over jezelf',`
Estou feliz|Ik ben blij|sjtoo f'-LIESJ
Estou doente|Ik ben ziek|sjtoo doe-Ẽ-t'
Dói-me a cabeça|Ik heb hoofdpijn|DOJ-m' a ka-BEE-sa
Estou preocupado / Estou preocupada|Ik maak me zorgen|sjtoo prie-o-koe-PA-doe
Tenho saudades tuas|Ik mis je|TAJ-njoe sau-DA-d'sj TOE-asj|Saudade is heimwee en verlangen tegelijk. Er is geen echt Nederlands woord voor.
Sinto-me melhor|Ik voel me beter|SĨ-toe-m' m'-LJOR`],
  ['Een ander steunen',`
Como te sentes?|Hoe voel je je?|KOO-moe t' SẼ-t'sj
O que se passa?|Wat is er aan de hand?|oe k' s' PA-sa
As melhoras!|Beterschap!|azj m'-LJO-rasj
Força!|Sterkte!|FOOR-sa
Parabéns!|Gefeliciteerd!|pa-ra-BÃJSJ
Não te preocupes|Maak je geen zorgen|nãu t' prie-o-KOE-p'sj`],
  ['Het lichaam',`
a cabeça|het hoofd|a ka-BEE-sa
a mão|de hand|a MÃU
os olhos|de ogen|oez O-ljoesj
a boca|de mond|a BOO-ka
as costas|de rug|asj KOSJ-tasj
o pé|de voet|oe PÈ`]],
  gids:`<p><b>Gevoelens gaan met estar:</b> <i>estou feliz, estou triste</i>. Woorden op <i>-o</i> passen zich aan jou aan: een man is <i>cansado</i>, een vrouw <i>cansada</i>. Woorden op <i>-e</i> of <i>-z</i> blijven gelijk: <i>doente, feliz</i>.</p>
<p><b>Pijn.</b> <i>Dói-me a cabeça</i> is letterlijk “het hoofd doet mij pijn”. Bij meervoud: <i>doem-me as costas</i> (mijn rug doet pijn).</p>
<p><b>Me en te staan erachter</b> in Portugal, met een streepje: <i>sinto-me</i>. Na <i>não</i>, <i>que</i> en vraagwoorden springen ze ervoor: <i>não me sinto bem</i>, <i>como te sentes?</i></p>`,
  dlg:{t:'Gaat het wel?', wie:'Sara', l:[
    ['a','Olá! O que se passa?','Hallo! Wat is er aan de hand?'],
    ['j','Estou doente. Dói-me a cabeça.','Ik ben ziek. Ik heb hoofdpijn.'],
    ['a','As melhoras! Vou orar por ti.','Beterschap! Ik zal voor je bidden.'],
    ['j','Obrigado. Já me sinto melhor.','Dank je wel. Ik voel me al beter.'],
    ['a','Não te preocupes. Força!','Maak je geen zorgen. Sterkte!'],
    ['j','Deus é fiel. Até domingo!','God is trouw. Tot zondag!']]}},

{ k:'onderweg', t:'Onderweg', s:'Vervoer, de weg vragen en in de stad',
  les:[
  ['Vervoer',`
o autocarro|de bus|oe au-to-KA-roe
o comboio|de trein|oe kõ-BO-joe
o carro|de auto|oe KA-roe
a bicicleta|de fiets|a bie-sie-KLÈ-ta
a paragem|de halte|a pa-RA-zjãj
a estação|het station|a sjta-SÃU`],
  ['De weg',`
à direita|rechts|a die-REJ-ta
à esquerda|links|a SJKEER-da
em frente|rechtdoor|ãj FRẼ-t'
perto|dichtbij|PÈR-toe
longe|ver weg|LÕ-zj'
a rua|de straat|a ROE-a`],
  ['Zinnen voor onderweg',`
Onde fica a igreja?|Waar is de kerk?|Õ-d' FIE-ka a ie-GREJ-zja|Voor vaste plekken gebruik je 'ficar'.
Estou perdido / Estou perdida|Ik ben verdwaald|sjtoo p'r-DIE-doe
Vou de comboio|Ik ga met de trein|voo d' kõ-BO-joe
Estou a caminho|Ik ben onderweg|sjtoo a ka-MIE-njoe
Chego daqui a dez minutos|Ik ben er over tien minuten|SJEE-goe da-KIE a dèzj mie-NOE-toesj
Precisas de boleia?|Heb je een lift nodig?|pr'-SIE-zazj d' boe-LEJ-a`],
  ['Om je heen',`
a casa|het huis|a KA-za
o telemóvel|de mobiele telefoon|oe t'-l'-MO-vèl
a casa de banho|de wc, de badkamer|a KA-za d' BA-njoe
a loja|de winkel|a LO-zja
o trabalho|het werk|oe tra-BA-ljoe
a escola|de school|a SJKO-la`]],
  gids:`<p><b>Met de …</b> Vervoer gaat met <i>de</i>: <i>de comboio, de carro, de autocarro, de bicicleta</i>. Uitzondering: te voet is <i>a pé</i>.</p>
<p><b>Gaan (ir)</b></p>
<table><tr><td>eu vou</td><td>ik ga</td></tr><tr><td>tu vais</td><td>jij gaat</td></tr><tr><td>ele, ela vai</td><td>hij, zij gaat</td></tr><tr><td>nós vamos</td><td>wij gaan</td></tr><tr><td>eles vão</td><td>zij gaan</td></tr></table>
<p><b>À of para?</b> <i>Vou à igreja</i>: ik ga even naar de kerk en kom weer terug. <i>Vou para casa</i>: ik ga naar huis en blijf daar.</p>`,
  dlg:{t:'De weg naar de kerk', wie:'een voorbijganger', l:[
    ['j','Desculpe, onde fica a igreja?','Sorry, waar is de kerk?'],
    ['a','É perto. Em frente e depois à direita.','Het is dichtbij. Rechtdoor en dan rechts.'],
    ['j','Mais devagar, por favor.','Langzamer, alsjeblieft.'],
    ['a','Em frente… e depois à direita.','Rechtdoor… en dan rechts.'],
    ['j','Já percebi. Muito obrigado!','Nu begrijp ik het. Heel erg bedankt!'],
    ['a','De nada. Boa tarde!','Graag gedaan. Goedemiddag!']]}},

{ k:'tijden', t:'Gisteren en morgen', s:'Vertellen wat je deed en wat je gaat doen',
  les:[
  ['Wat ik deed',`
Fui à igreja|Ik ben naar de kerk geweest|foej a ie-GREJ-zja
Comi bem|Ik heb goed gegeten|koe-MIE BÃJ
Falei com o pastor|Ik heb met de pastor gesproken|fa-LEJ kõ oe pasj-TOOR
Vi um amigo|Ik heb een vriend gezien|vie ũ a-MIE-goe
Cheguei tarde|Ik kwam laat aan|sj'-GEJ TAR-d'
Gostei muito|Ik vond het heel leuk|goesj-TEJ MOEJ-toe`],
  ['Vragen over gisteren',`
O que fizeste ontem?|Wat heb je gisteren gedaan?|oe k' fie-ZÈSJ-t' Õ-tãj
Onde estiveste?|Waar was je?|Õ-d' sjtie-VÈSJ-t'
Percebeste?|Heb je het begrepen?|p'r-s'-BEESJ-t'
Já comeste?|Heb je al gegeten?|zja koe-MEESJ-t'
Ainda não|Nog niet|a-Ĩ-da NÃU
Já percebi|Nu begrijp ik het|zja p'r-s'-BIE`],
  ['Plannen',`
Vou estudar amanhã|Ik ga morgen studeren|voo sjtoe-DAR a-ma-NJÃ
Vou telefonar-te|Ik ga je bellen|voo t'-l'-foe-NAR-t'
Vais à reunião?|Ga je naar de dienst?|vajz a rie-oe-nie-ÃU
Vamos sair|We gaan uit|VA-moesj sa-IER
Vai correr bem|Het komt goed|vaj koe-REER BÃJ
no próximo ano|volgend jaar|noe PRO-sie-moe A-noe`],
  ['Wanneer en hoe vaak',`
antes|eerder, ervoor|Ã-t'sj
depois|daarna|d'-POJSJ
sempre|altijd|SẼ-pr'
nunca|nooit|NŨ-ka
às vezes|soms|azj VEE-z'sj
cedo|vroeg|SEE-doe`]],
  gids:`<p><b>Toekomst is makkelijk:</b> gebruik <i>ir</i> + een heel werkwoord, precies als “ik ga … doen”. <i>Vou orar</i> (ik ga bidden), <i>vamos cantar</i> (we gaan zingen).</p>
<p><b>Verleden tijd.</b> Eén vorm voor zowel “ik sprak” als “ik heb gesproken”:</p>
<table><tr><th></th><th>falar</th><th>comer</th><th>ir / ser</th></tr><tr><td>eu</td><td>falei</td><td>comi</td><td>fui</td></tr><tr><td>tu</td><td>falaste</td><td>comeste</td><td>foste</td></tr><tr><td>ele, ela</td><td>falou</td><td>comeu</td><td>foi</td></tr><tr><td>nós</td><td>falámos</td><td>comemos</td><td>fomos</td></tr><tr><td>eles</td><td>falaram</td><td>comeram</td><td>foram</td></tr></table>
<p><b>Já</b> is een handig woordje: <i>já comi</i> = ik heb al gegeten.</p>`,
  dlg:{t:'Hoe was je dag?', wie:'Catarina', l:[
    ['a','O que fizeste ontem?','Wat heb je gisteren gedaan?'],
    ['j','Fui à igreja. Gostei muito.','Ik ben naar de kerk geweest. Ik vond het heel leuk.'],
    ['a','Falaste com o pastor?','Heb je met de pastor gesproken?'],
    ['j','Ainda não. Vou falar amanhã.','Nog niet. Ik ga morgen praten.'],
    ['a','Vai correr bem!','Het komt goed!'],
    ['j','Obrigado. Vou telefonar-te depois.','Dank je wel. Ik ga je daarna bellen.']]}},

{ k:'brpt', t:'Typisch Portugal', s:'Woorden en uitroepen die je in Portugal elke dag hoort',
  les:[
  ['Kleding en in huis',`
o frigorífico|de koelkast|oe frie-goe-RIE-fie-koe
o gelado|het ijsje|oe zj'-LA-doe
a camisola|de trui|a ka-mie-ZO-la
o fato|het pak (kleding)|oe FA-toe
as calças|de broek|asj KAL-sasj
o ecrã|het scherm|oe è-KRÃ`],
  ['In het dagelijks leven',`
a equipa|het team|a ie-KIE-pa
a palavra-passe|het wachtwoord|a pa-LA-vra PA-s'
a morada|het adres|a moe-RA-da
o talho|de slagerij|oe TA-ljoe
a passadeira|het zebrapad|a pa-sa-DEJ-ra
a chávena|het kopje|a SJA-v'-na`],
  ['Uitroepen',`
Fixe!|Leuk, cool!|FIE-sj'
Está bem|Oké|sjta BÃJ
Pois é|Ja, precies|pojz È|Portugezen zeggen dit de hele dag door.
Estou?|Hallo? (aan de telefoon)|sjtoo|Letterlijk 'ben ik (er)?'
Com certeza|Zeker weten|kõ s'r-TEE-za
Nós vamos|Wij gaan|nozj VA-moesj`],
  ['Korte zinnetjes',`
Tu és|Jij bent (van 'ser')|toe ÈSJ
Amo-te|Ik hou van je|A-moe-t'
Diz-me|Zeg het me|DIEZJ-m'
Dá-me um minuto|Geef me een minuut|DA-m' ũ mie-NOE-toe
Liga-me|Bel me|LIE-ga-m'
Vemo-nos depois|We zien elkaar later|VEE-moe-noezj d'-POJSJ`]],
  gids:`<p><b>Uitroepen.</b> Deze hoor je in Portugal de hele dag:</p>
<table><tr><th>Portugees</th><th>Wanneer</th></tr><tr><td>Fixe!</td><td>je vindt iets leuk</td></tr><tr><td>Está bem</td><td>je vindt het goed</td></tr><tr><td>Pois é</td><td>je bent het met iemand eens</td></tr><tr><td>Estou?</td><td>je neemt de telefoon op</td></tr></table>
<p><b>Me en te komen achteraan.</b> In een gewone zin staan ze na het werkwoord, met een streepje: <i>amo-te</i>, <i>diz-me</i>, <i>liga-me</i>. Na <i>não</i> staan ze ervoor: <i>não te preocupes</i>.</p>`,
  dlg:{t:'Kletsen na de dienst', wie:'Beatriz', l:[
    ['a','Olá! Está tudo bem contigo?','Hallo! Alles goed met jou?'],
    ['j','Tudo bem! E tu?','Alles goed! En jij?'],
    ['a','Também! Vais de autocarro?','Met mij ook! Ga je met de bus?'],
    ['j','Sim, vou de autocarro.','Ja, ik ga met de bus.'],
    ['a','Fixe! Vemo-nos no domingo.','Leuk! We zien elkaar zondag.'],
    ['j','Está bem! Até domingo.','Oké! Tot zondag.']]}},

{ k:'dienen', t:'Samen dienen', s:'Meedoen, helpen en napraten na de dienst', kerk:1,
  les:[
  ['Meedoen',`
o grupo de jovens|de jongerengroep|oe GROE-poe d' ZJO-vãjsj
o voluntário / a voluntária|de vrijwilliger|oe voe-lũ-TA-rie-oe
a ajuda|de hulp|a a-ZJOE-da
o convite|de uitnodiging|oe kõ-VIE-t'
o coro|het koor|oe KOO-roe
o evento|het evenement|oe ie-VẼ-toe`],
  ['Helpen en uitnodigen',`
Quero servir a Deus|Ik wil God dienen|KÈ-roe s'r-VIER a DEE-oesj
Precisam de ajuda?|Hebben jullie hulp nodig?|pr'-SIE-zãu d' a-ZJOE-da
Posso trazer um amigo?|Mag ik een vriend meenemen?|PO-soe tra-ZEER ũ a-MIE-goe
Estás convidado / Estás convidada|Je bent uitgenodigd|sjtasj kõ-vie-DA-doe
Vamos juntos|Laten we samen gaan|VA-moezj ZJŨ-toesj
Conta comigo|Reken op mij|KÕ-ta koe-MIE-goe`],
  ['Na de dienst',`
Gostei da mensagem|Ik vond de boodschap mooi|goesj-TEJ da mẽ-SA-zjãj
A reunião foi muito boa|De dienst was heel goed|a rie-oe-nie-ÃU foj MOEJ-toe BOO-a
Podes explicar isto?|Kun je dit uitleggen?|PO-d'z ejsj-plie-KAR IESJ-toe
Posso falar com o pastor?|Mag ik met de pastor praten?|PO-soe fa-LAR kõ oe pasj-TOOR
Podes orar comigo?|Kun je met mij bidden?|PO-d'z o-RAR koe-MIE-goe
Preciso de uma oração|Ik heb een gebed nodig|pr'-SIE-zoe DOE-ma o-ra-SÃU`],
  ['Hartelijk blijven',`
Estou a aprender, fala devagar|Ik ben aan het leren, praat langzaam|sjtoo a a-prẽ-DEER, FA-la d'-va-GAR
Corrige-me, por favor|Verbeter me, alsjeblieft|koe-RIE-zj'-m' poer fa-VOOR
Já falas muito bem!|Je spreekt al heel goed!|zja FA-lazj MOEJ-toe BÃJ
Boa semana para todos|Een fijne week voor iedereen|BOO-a s'-MA-na PA-ra TOO-doesj
Que Deus abençoe a tua família|Moge God je familie zegenen|k' DEE-oez a-bẽ-SOO-' a TOE-a fa-MIE-lie-a
Até domingo, se Deus quiser|Tot zondag, als God het wil|a-TÈ doe-MĨ-goe s' DEE-oesj kie-ZÈR`]],
  gids:`<p><b>Mag ik, kun je?</b> <i>Posso …?</i> is “mag ik?” of “kan ik?”. <i>Podes …?</i> is “kun je?”. Zet er een heel werkwoord achter en je hebt een nette vraag.</p>
<p><b>Tegen de pastor</b> zeg je beleefd <i>Pastor, pode orar comigo?</i> (dus <i>pode</i> in plaats van <i>podes</i>).</p>
<p><b>De snelste manier om te leren:</b> spreek met één persoon in de kerk af dat jullie de eerste vijf minuten na de dienst alleen Portugees praten. Begin met <i>Estou a aprender, fala devagar</i> en <i>Corrige-me, por favor</i>.</p>`,
  dlg:{t:'Napraten', wie:'Irmã Fátima', l:[
    ['a','Gostaste da reunião?','Vond je de dienst mooi?'],
    ['j','Sim, gostei da mensagem.','Ja, ik vond de boodschap mooi.'],
    ['a','Já falas muito bem português!','Je spreekt al heel goed Portugees!'],
    ['j','Obrigado! Estou a aprender. Precisam de ajuda?','Dank je wel! Ik ben aan het leren. Hebben jullie hulp nodig?'],
    ['a','Sim! Vens no sábado ao grupo de jovens?','Ja! Kom je zaterdag naar de jongerengroep?'],
    ['j','Conta comigo. Posso trazer um amigo?','Reken op mij. Mag ik een vriend meenemen?'],
    ['a','Claro! Até sábado, se Deus quiser.','Natuurlijk! Tot zaterdag, als God het wil.'],
    ['j','Amém. Boa semana para todos!','Amen. Een fijne week voor iedereen!']]}}
];
