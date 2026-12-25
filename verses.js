// Psalmen en bekende verzen in modern Portugees.
// Bron: Bíblia Livre (© 2018 Diego Santos, Mario Sérgio en Marco Teles, CC BY 3.0 BR, ebible.org/porbr2018),
// en waar m:1 staat de Bíblia Portuguesa Mundial (publiek domein, ebible.org/porbrbsl).
// AANGEPAST: Europese spelling en woordvolgorde (unigénito, faz-me), lidwoord voor bezit (o meu), Senhor in gewone letters, een enkel Braziliaans woord vervangen.
// Nederlands en Engels: eigen vertaling, regel voor regel.
// Regel:  [versnummer) ]Portugees | Nederlands | Engels
const VERSES = [
{ k:'ps23', c:'p', m:1, ref:['Salmo 23','Psalm 23','Psalm 23'], t:['De Heer is mijn herder','The Lord is my shepherd'], x:`
1) O Senhor é o meu pastor;|De Heer is mijn herder;|The Lord is my shepherd;
nada me faltará.|niets zal mij ontbreken.|I will lack nothing.
2) Ele faz-me repousar em pastos verdejantes.|Hij laat mij rusten in groene weiden.|He makes me rest in green pastures.
Ele conduz-me junto a águas tranquilas.|Hij leidt mij langs rustig water.|He leads me beside quiet waters.
3) Ele restaura a minha alma.|Hij herstelt mijn ziel.|He restores my soul.
Ele guia-me pelos caminhos da justiça|Hij leidt mij op de wegen van de gerechtigheid|He guides me along the paths of righteousness
por amor do seu nome.|omwille van zijn naam.|for the sake of his name.
4) Ainda que eu ande pelo vale da sombra da morte,|Al ga ik door het dal van de schaduw van de dood,|Even if I walk through the valley of the shadow of death,
não temerei mal algum, pois tu estás comigo.|ik zal geen kwaad vrezen, want U bent bij mij.|I will fear no evil, for you are with me.
A tua vara e o teu cajado consolam-me.|Uw stok en uw staf troosten mij.|Your rod and your staff comfort me.
5) Tu preparas uma mesa diante de mim|U maakt een tafel voor mij klaar|You prepare a table before me
na presença dos meus inimigos.|in het bijzijn van mijn vijanden.|in the presence of my enemies.
Tu unges a minha cabeça com óleo.|U zalft mijn hoofd met olie.|You anoint my head with oil.
O meu cálice transborda.|Mijn beker stroomt over.|My cup overflows.
6) Certamente a bondade e a misericórdia me seguirão|Zeker zullen goedheid en barmhartigheid mij volgen|Surely goodness and mercy will follow me
todos os dias da minha vida,|alle dagen van mijn leven,|all the days of my life,
e habitarei na casa do Senhor para sempre.|en ik zal voor altijd in het huis van de Heer wonen.|and I will live in the house of the Lord for ever.` },

{ k:'ps91', c:'p', ref:['Salmo 91','Psalm 91','Psalm 91'], t:['In de schaduw van de Almachtige','In the shadow of the Almighty'], x:`
1) Aquele que habita no esconderijo do Altíssimo|Wie woont in de schuilplaats van de Allerhoogste|He who dwells in the hiding place of the Most High
descansa à sombra do Todo-Poderoso.|rust in de schaduw van de Almachtige.|rests in the shadow of the Almighty.
2) Eu digo do Senhor: Ele é o meu refúgio|Ik zeg van de Heer: Hij is mijn toevlucht|I say of the Lord: He is my refuge
e a minha fortaleza; o meu Deus, em quem confio.|en mijn vesting; mijn God, op wie ik vertrouw.|and my fortress; my God, in whom I trust.
3) Porque ele te livrará da armadilha do caçador|Want Hij zal je bevrijden uit de val van de jager|For he will free you from the hunter's trap
e da peste mortal.|en van de dodelijke pest.|and from the deadly plague.
4) Ele te cobrirá com as suas penas,|Hij zal je bedekken met zijn veren,|He will cover you with his feathers,
e debaixo das suas asas encontrarás refúgio;|en onder zijn vleugels zul je een schuilplaats vinden;|and under his wings you will find refuge;
a verdade dele é escudo e couraça.|zijn waarheid is een schild en een harnas.|his truth is a shield and armour.
5) Não terás medo do terror de noite,|Je zult niet bang zijn voor de schrik van de nacht,|You will not be afraid of the terror by night,
nem da flecha que voa de dia;|en niet voor de pijl die overdag vliegt;|nor of the arrow that flies by day;
6) nem da peste que anda na escuridão,|niet voor de pest die rondgaat in het donker,|nor of the plague that walks in the darkness,
nem da mortandade que assola ao meio-dia.|en niet voor het verderf dat midden op de dag toeslaat.|nor of the destruction that strikes at midday.
7) Mil cairão ao teu lado, e dez mil à tua direita,|Duizend zullen er naast je vallen, tienduizend rechts van je,|A thousand will fall beside you, ten thousand at your right,
mas não te atingirá.|maar jou zal het niet treffen.|but it will not strike you.
8) Somente com os teus olhos observarás,|Alleen met je ogen zul je toekijken,|Only with your eyes will you watch,
e verás a retribuição dos perversos.|en je zult de vergelding van de slechten zien.|and you will see the punishment of the wicked.
9) Pois tu, Senhor, és o meu refúgio.|Want U, Heer, bent mijn toevlucht.|For you, Lord, are my refuge.
Fizeste do Altíssimo a tua habitação.|Je hebt van de Allerhoogste je woning gemaakt.|You have made the Most High your home.
10) Nenhum mal te sucederá,|Geen kwaad zal je overkomen,|No evil will happen to you,
nem praga alguma chegará à tua tenda.|geen enkele plaag zal bij je tent komen.|no plague will come near your tent.
11) Porque ele dará ordens aos seus anjos a teu respeito,|Want Hij zal zijn engelen over jou opdracht geven,|For he will give his angels orders about you,
para te guardarem em todos os teus caminhos.|om je te beschermen op al je wegen.|to guard you in all your ways.
12) Eles te sustentarão pelas mãos,|Zij zullen je op handen dragen,|They will hold you up with their hands,
para que não tropeces em alguma pedra.|zodat je niet over een steen struikelt.|so that you do not trip over a stone.
13) Pisarás o leão e a cobra;|Je zult op de leeuw en de slang stappen;|You will step on the lion and the snake;
esmagarás com os pés o filho do leão e a serpente.|je zult de jonge leeuw en het serpent vertrappen.|you will crush the young lion and the serpent underfoot.
14) Porque ele me amou tanto, eu também o livrarei;|Omdat hij zoveel van Mij hield, zal Ik hem ook bevrijden;|Because he loved me so much, I will also free him;
eu o porei num alto retiro, porque ele conhece o meu nome.|Ik zal hem veilig hoog zetten, omdat hij mijn naam kent.|I will set him safely on high, because he knows my name.
15) Ele me invocará, e eu lhe responderei;|Hij zal Mij aanroepen, en Ik zal hem antwoorden;|He will call on me, and I will answer him;
estarei com ele na angústia;|Ik zal bij hem zijn in de nood;|I will be with him in trouble;
eu o livrarei, e lhe darei honra.|Ik zal hem bevrijden en hem eer geven.|I will free him and give him honour.
16) Eu o satisfarei com vida longa,|Ik zal hem tevreden maken met een lang leven,|I will satisfy him with a long life,
e lhe mostrarei a minha salvação.|en Ik zal hem mijn redding laten zien.|and I will show him my salvation.` },

{ k:'ps121', c:'p', ref:['Salmo 121','Psalm 121','Psalm 121'], t:['Mijn hulp komt van de Heer','My help comes from the Lord'], x:`
1) Levanto os meus olhos para os montes.|Ik sla mijn ogen op naar de bergen.|I lift up my eyes to the mountains.
De onde virá o meu socorro?|Waar zal mijn hulp vandaan komen?|Where will my help come from?
2) O meu socorro vem do Senhor,|Mijn hulp komt van de Heer,|My help comes from the Lord,
que fez o céu e a terra.|die hemel en aarde heeft gemaakt.|who made heaven and earth.
3) Ele não deixará o teu pé vacilar;|Hij zal je voet niet laten wankelen;|He will not let your foot slip;
o teu guardião não dormitará.|jouw Beschermer zal niet indutten.|your guardian will not doze off.
4) Eis que não dormitará nem dormirá|Zie, Hij zal niet indutten en niet slapen,|See, he will neither doze nor sleep,
o Guardião de Israel.|de Beschermer van Israël.|the Guardian of Israel.
5) O Senhor é quem te guarda;|De Heer is het die jou beschermt;|It is the Lord who guards you;
o Senhor é a sombra à tua direita.|de Heer is de schaduw aan je rechterkant.|the Lord is the shade at your right side.
6) O sol não te ferirá de dia,|De zon zal je overdag geen kwaad doen,|The sun will not harm you by day,
nem a lua de noite.|en de maan niet in de nacht.|nor the moon by night.
7) O Senhor te guardará de todo o mal;|De Heer zal je beschermen tegen alle kwaad;|The Lord will guard you from all evil;
guardará a tua alma.|Hij zal je ziel bewaren.|he will guard your soul.
8) O Senhor guardará a tua saída e a tua entrada,|De Heer zal je gaan en je komen bewaren,|The Lord will guard your going and your coming,
desde agora e para sempre.|van nu aan en voor altijd.|from now on and for ever.` },

{ k:'ps100', c:'p', ref:['Salmo 100','Psalm 100','Psalm 100'], t:['Juich voor de Heer','Shout for joy to the Lord'], x:`
1) Jubilai ao Senhor, toda a terra!|Juich voor de Heer, heel de aarde!|Shout for joy to the Lord, all the earth!
2) Servi ao Senhor com alegria;|Dien de Heer met blijdschap;|Serve the Lord with gladness;
vinde perante a sua presença com cântico.|kom zingend bij Hem.|come into his presence with singing.
3) Sabei que o Senhor é Deus;|Weet dat de Heer God is;|Know that the Lord is God;
foi ele que nos fez, e a ele pertencemos;|Hij heeft ons gemaakt, en wij horen bij Hem;|it was he who made us, and we belong to him;
somos o seu povo, e ovelhas do seu pasto.|wij zijn zijn volk en de schapen van zijn weide.|we are his people, and the sheep of his pasture.
4) Entrai pelas suas portas com ações de graças,|Ga zijn poorten binnen met dankzegging,|Enter his gates with thanksgiving,
pelos seus pátios com cântico de louvor;|zijn voorhoven met een loflied;|his courts with a song of praise;
dai-lhe graças, e bendizei o seu nome.|dank Hem en zegen zijn naam.|give him thanks, and bless his name.
5) Pois o Senhor é bom, o seu leal amor dura para sempre;|Want de Heer is goed, zijn trouwe liefde duurt voor altijd;|For the Lord is good, his loyal love lasts for ever;
e a sua fidelidade de geração em geração.|en zijn trouw van generatie op generatie.|and his faithfulness from generation to generation.` },

{ k:'ps1', c:'p', m:1, ref:['Salmo 1','Psalm 1','Psalm 1'], t:['Als een boom aan het water','Like a tree by the water'], x:`
1) Bem-aventurado é o homem que não anda no conselho dos ímpios,|Gelukkig is de man die niet leeft naar de raad van goddelozen,|Blessed is the man who does not follow the advice of the wicked,
nem se detém no caminho dos pecadores,|die niet stilstaat op de weg van zondaars,|nor stands in the way of sinners,
nem se assenta na roda dos escarnecedores;|en niet in de kring van spotters gaat zitten;|nor sits in the circle of mockers;
2) mas o seu prazer está na lei do Senhor.|maar zijn vreugde ligt in de wet van de Heer.|but his delight is in the law of the Lord.
Na sua lei ele medita de dia e de noite.|Over zijn wet denkt hij na, dag en nacht.|On his law he meditates day and night.
3) Ele será como uma árvore plantada junto a correntes de águas,|Hij zal zijn als een boom, geplant aan waterstromen,|He will be like a tree planted by streams of water,
que dá o seu fruto na estação própria,|die zijn vrucht geeft in het juiste seizoen,|which gives its fruit in the right season,
e cuja folha não murcha.|en waarvan het blad niet verwelkt.|and whose leaf does not wither.
Tudo o que ele fizer prosperará.|Alles wat hij doet, zal goed gaan.|Everything he does will prosper.
4) Os ímpios não são assim,|Zo zijn de goddelozen niet,|The wicked are not like that,
mas são como a palha que o vento dispersa.|zij zijn als het kaf dat de wind verstrooit.|but are like the chaff that the wind scatters.
5) Portanto, os ímpios não subsistirão no juízo,|Daarom zullen de goddelozen niet standhouden in het oordeel,|Therefore the wicked will not stand in the judgement,
nem os pecadores na congregação dos justos.|en zondaars niet in de gemeente van de rechtvaardigen.|nor sinners in the assembly of the righteous.
6) Pois o Senhor conhece o caminho dos justos,|Want de Heer kent de weg van de rechtvaardigen,|For the Lord knows the way of the righteous,
mas o caminho dos ímpios perecerá.|maar de weg van de goddelozen loopt dood.|but the way of the wicked will perish.` },

{ k:'ps103', c:'p', ref:['Salmo 103:1-5','Psalm 103:1-5','Psalm 103:1-5'], t:['Zegen de Heer, mijn ziel','Bless the Lord, my soul'], x:`
1) Bendize ao Senhor, ó minha alma;|Zegen de Heer, o mijn ziel;|Bless the Lord, O my soul;
e tudo o que há em mim bendiga o seu santo nome.|en laat alles in mij zijn heilige naam zegenen.|and let everything in me bless his holy name.
2) Bendize ao Senhor, ó minha alma, e não te esqueças|Zegen de Heer, o mijn ziel, en vergeet niet|Bless the Lord, O my soul, and do not forget
de nenhum dos seus benefícios.|ook maar één van zijn weldaden.|any of his benefits.
3) Ele é o que perdoa todas as tuas perversidades,|Hij is het die al je kwaad vergeeft,|He is the one who forgives all your wrongs,
e te sara de todas as tuas enfermidades;|en je geneest van al je ziekten;|and heals you of all your diseases;
4) que resgata a tua vida da destruição;|die je leven redt van de ondergang;|who rescues your life from destruction;
que te coroa com leal bondade e misericórdia;|die je kroont met trouwe goedheid en barmhartigheid;|who crowns you with loyal kindness and mercy;
5) que sacia o teu desejo de boas coisas,|die je verlangen naar goede dingen vervult,|who satisfies your desire for good things,
de modo que a tua juventude se renova como a águia.|zodat je jeugd zich vernieuwt als een arend.|so that your youth is renewed like the eagle.` },

{ k:'ps27', c:'p', m:1, ref:['Salmo 27:1','Psalm 27:1','Psalm 27:1'], t:['Mijn licht en mijn redding','My light and my salvation'], x:`
O Senhor é a minha luz e a minha salvação.|De Heer is mijn licht en mijn redding.|The Lord is my light and my salvation.
A quem temerei?|Voor wie zou ik vrezen?|Whom shall I fear?
O Senhor é a fortaleza da minha vida.|De Heer is de vesting van mijn leven.|The Lord is the fortress of my life.
De quem terei medo?|Voor wie zou ik bang zijn?|Of whom shall I be afraid?` },

{ k:'ps34', c:'p', ref:['Salmo 34:8','Psalm 34:9','Psalm 34:8'], t:['Proef dat de Heer goed is','Taste that the Lord is good'], x:`
Experimentai e vede que o Senhor é bom;|Proef en zie dat de Heer goed is;|Try and see that the Lord is good;
bem-aventurado é o homem que nele confia.|gelukkig is de mens die op Hem vertrouwt.|blessed is the man who trusts in him.` },

{ k:'ps37', c:'p', ref:['Salmo 37:4-5','Psalm 37:4-5','Psalm 37:4-5'], t:['Vertrouw je weg toe aan de Heer','Commit your way to the Lord'], x:`
4) Agrada-te no Senhor,|Vind je vreugde in de Heer,|Delight in the Lord,
e ele te concederá os desejos do teu coração.|en Hij zal je geven wat je hart verlangt.|and he will grant you the desires of your heart.
5) Entrega o teu caminho ao Senhor;|Vertrouw je weg toe aan de Heer;|Hand your way over to the Lord;
confia nele, e ele agirá.|vertrouw op Hem, en Hij zal handelen.|trust in him, and he will act.` },

{ k:'ps46', c:'p', m:1, ref:['Salmo 46:1','Psalm 46:2','Psalm 46:1'], t:['God is onze toevlucht','God is our refuge'], x:`
Deus é o nosso refúgio e fortaleza,|God is onze toevlucht en vesting,|God is our refuge and fortress,
socorro bem presente na angústia.|een hulp die er echt is in nood.|a help that is truly present in trouble.` },

{ k:'ps51', c:'p', m:1, ref:['Salmo 51:10','Psalm 51:12','Psalm 51:10'], t:['Een zuiver hart','A pure heart'], x:`
Cria em mim um coração puro, ó Deus.|Schep in mij een zuiver hart, o God.|Create in me a pure heart, O God.
Renova dentro de mim um espírito reto.|Vernieuw in mij een oprechte geest.|Renew within me an upright spirit.` },

{ k:'ps118', c:'p', ref:['Salmo 118:24','Psalm 118:24','Psalm 118:24'], t:['De dag die de Heer maakte','The day the Lord has made'], x:`
Este é o dia que o Senhor fez;|Dit is de dag die de Heer gemaakt heeft;|This is the day that the Lord has made;
jubilemos e alegremo-nos nele.|laten we juichen en er blij om zijn.|let us rejoice and be glad in it.` },

{ k:'ps119', c:'p', m:1, ref:['Salmo 119:105','Psalm 119:105','Psalm 119:105'], t:['Een lamp voor mijn voeten','A lamp for my feet'], x:`
A tua palavra é lâmpada para os meus pés,|Uw woord is een lamp voor mijn voeten,|Your word is a lamp for my feet,
e luz para o meu caminho.|en een licht voor mijn weg.|and a light for my path.` },

{ k:'ps150', c:'p', ref:['Salmo 150:6','Psalm 150:6','Psalm 150:6'], t:['Alles wat ademt','Everything that breathes'], x:`
Tudo o que respira louve o Senhor!|Laat alles wat ademt de Heer loven!|Let everything that breathes praise the Lord!
Aleluia!|Halleluja!|Hallelujah!` },

{ k:'jo316', c:'v', m:1, ref:['João 3:16','Johannes 3:16','John 3:16'], t:['Zo lief had God de wereld','God so loved the world'], x:`
Porque Deus amou o mundo de tal maneira|Want God hield zoveel van de wereld|For God loved the world so much
que deu o seu Filho unigénito,|dat Hij zijn eniggeboren Zoon gaf,|that he gave his only begotten Son,
para que todo aquele que nele crê não pereça,|zodat iedereen die in Hem gelooft niet verloren gaat,|so that everyone who believes in him may not perish,
mas tenha a vida eterna.|maar eeuwig leven heeft.|but have eternal life.` },

{ k:'fp413', c:'v', ref:['Filipenses 4:13','Filippenzen 4:13','Philippians 4:13'], t:['Christus geeft mij kracht','Christ gives me strength'], n:['In de kerk hoor je ook vaak: “Tudo posso naquele que me fortalece.”','In church you will also often hear: “Tudo posso naquele que me fortalece.”'], x:`
Posso todas as coisas|Ik kan alles|I can do all things
em Cristo que me fortalece.|in Christus, die mij kracht geeft.|in Christ, who strengthens me.` },

{ k:'jr2911', c:'v', ref:['Jeremias 29:11','Jeremia 29:11','Jeremiah 29:11'], t:['Een toekomst met hoop','A future with hope'], x:`
Porque eu sei os pensamentos|Want Ik ken de gedachten|For I know the thoughts
que penso quanto a vós, diz o Senhor,|die Ik over jullie heb, zegt de Heer,|that I think about you, says the Lord,
pensamentos de paz, e não de calamidade,|gedachten van vrede, en niet van onheil,|thoughts of peace, and not of disaster,
para vos dar um futuro com esperança.|om jullie een toekomst met hoop te geven.|to give you a future with hope.` },

{ k:'is4110', c:'v', ref:['Isaías 41:10','Jesaja 41:10','Isaiah 41:10'], t:['Wees niet bang','Do not be afraid'], x:`
Não temas, porque eu estou contigo;|Wees niet bang, want Ik ben bij je;|Do not fear, because I am with you;
não te assombres, porque eu sou o teu Deus.|schrik niet, want Ik ben je God.|do not be alarmed, because I am your God.
Eu fortaleço-te, ajudo-te,|Ik maak je sterk, Ik help je,|I strengthen you, I help you,
e sustento-te com a minha mão direita de justiça.|en Ik houd je vast met mijn rechtvaardige rechterhand.|and I hold you up with my righteous right hand.` },

{ k:'is4031', c:'v', ref:['Isaías 40:31','Jesaja 40:31','Isaiah 40:31'], t:['Vleugels als arenden','Wings like eagles'], x:`
Mas os que confiam no Senhor renovarão as forças,|Maar wie op de Heer vertrouwen, krijgen nieuwe kracht,|But those who trust in the Lord will renew their strength,
subirão com asas como águias;|zij zullen opstijgen met vleugels als arenden;|they will rise up with wings like eagles;
correrão, e não se cansarão;|zij zullen rennen en niet moe worden;|they will run and not get tired;
caminharão, e não se fatigarão.|zij zullen lopen en niet uitgeput raken.|they will walk and not grow weary.` },

{ k:'js19', c:'v', ref:['Josué 1:9','Jozua 1:9','Joshua 1:9'], t:['Wees sterk en moedig','Be strong and brave'], x:`
Olha que te mando que te esforces e sejas valente:|Kijk, Ik beveel je om sterk en moedig te zijn:|Look, I command you to be strong and brave:
não temas nem desmaies,|wees niet bang en verlies de moed niet,|do not fear and do not lose heart,
porque o Senhor teu Deus será contigo|want de Heer, je God, zal met je zijn|for the Lord your God will be with you
onde quer que fores.|waar je ook gaat.|wherever you go.` },

{ k:'pv35', c:'v', ref:['Provérbios 3:5-6','Spreuken 3:5-6','Proverbs 3:5-6'], t:['Vertrouw met heel je hart','Trust with all your heart'], x:`
5) Confia no Senhor com todo o teu coração,|Vertrouw op de Heer met heel je hart,|Trust in the Lord with all your heart,
e não te apoies no teu próprio entendimento.|en steun niet op je eigen inzicht.|and do not lean on your own understanding.
6) Reconhece-o em todos os teus caminhos,|Erken Hem op al je wegen,|Acknowledge him in all your ways,
e ele endireitará as tuas veredas.|en Hij zal je paden recht maken.|and he will make your paths straight.` },

{ k:'gn11', c:'v', m:1, ref:['Génesis 1:1','Genesis 1:1','Genesis 1:1'], t:['In het begin','In the beginning'], x:`
No princípio, Deus criou|In het begin schiep God|In the beginning God created
os céus e a terra.|de hemel en de aarde.|the heavens and the earth.` },

{ k:'nm624', c:'v', m:1, ref:['Números 6:24-26','Numeri 6:24-26','Numbers 6:24-26'], t:['De zegen','The blessing'], x:`
24) O Senhor te abençoe e te guarde.|Moge de Heer je zegenen en je beschermen.|May the Lord bless you and keep you.
25) O Senhor faça resplandecer o seu rosto sobre ti,|Moge de Heer zijn gezicht over je laten stralen,|May the Lord make his face shine on you,
e tenha misericórdia de ti.|en barmhartig voor je zijn.|and have mercy on you.
26) O Senhor levante o seu rosto sobre ti,|Moge de Heer zijn gezicht naar je opheffen,|May the Lord lift up his face to you,
e te dê a paz.|en je vrede geven.|and give you peace.` },

{ k:'is535', c:'v', m:1, ref:['Isaías 53:5','Jesaja 53:5','Isaiah 53:5'], t:['Door zijn wonden genezen','Healed by his wounds'], x:`
Mas ele foi trespassado pelas nossas transgressões.|Maar Hij werd doorboord om onze overtredingen.|But he was pierced for our transgressions.
Ele foi esmagado pelas nossas iniquidades.|Hij werd verbrijzeld om ons onrecht.|He was crushed for our iniquities.
O castigo que nos trouxe a paz estava sobre ele;|De straf die ons vrede bracht, lag op Hem;|The punishment that brought us peace was on him;
e pelas suas feridas fomos curados.|en door zijn wonden zijn wij genezen.|and by his wounds we were healed.` },

{ k:'jr333', c:'v', ref:['Jeremias 33:3','Jeremia 33:3','Jeremiah 33:3'], t:['Roep tot Mij','Call to me'], x:`
Clama a mim, e eu te responderei;|Roep tot Mij, en Ik zal je antwoorden;|Call to me, and I will answer you;
e te direi coisas grandes e difíceis|en Ik zal je grote en moeilijke dingen vertellen|and I will tell you great and difficult things
que tu não conheces.|die jij niet kent.|that you do not know.` },

{ k:'mt633', c:'v', ref:['Mateus 6:33','Matteüs 6:33','Matthew 6:33'], t:['Zoek eerst het koninkrijk','Seek first the kingdom'], x:`
Mas buscai primeiramente o reino de Deus e a sua justiça,|Maar zoek eerst het koninkrijk van God en zijn gerechtigheid,|But seek first the kingdom of God and his righteousness,
e todas essas coisas vos serão acrescentadas.|en al die dingen zullen jullie erbij krijgen.|and all those things will be added to you.` },

{ k:'mt77', c:'v', ref:['Mateus 7:7','Matteüs 7:7','Matthew 7:7'], t:['Vraag, zoek, klop','Ask, seek, knock'], x:`
Pedi, e vos será dado;|Vraag, en jullie zal gegeven worden;|Ask, and it will be given to you;
buscai, e achareis;|zoek, en jullie zullen vinden;|seek, and you will find;
batei, e vos será aberto.|klop, en er zal voor jullie worden opengedaan.|knock, and it will be opened to you.` },

{ k:'mt1128', c:'v', ref:['Mateus 11:28','Matteüs 11:28','Matthew 11:28'], t:['Kom naar Mij','Come to me'], x:`
Vinde a mim todos vós|Kom allemaal naar Mij|Come to me, all of you
que estais cansados e sobrecarregados,|die moe zijn en zwaar beladen,|who are tired and overburdened,
e eu vos farei descansar.|en Ik zal jullie rust geven.|and I will give you rest.` },

{ k:'jo11', c:'v', m:1, ref:['João 1:1','Johannes 1:1','John 1:1'], t:['Het Woord','The Word'], x:`
No princípio era o Verbo,|In het begin was het Woord,|In the beginning was the Word,
e o Verbo estava com Deus,|en het Woord was bij God,|and the Word was with God,
e o Verbo era Deus.|en het Woord was God.|and the Word was God.` },

{ k:'jo832', c:'v', ref:['João 8:32','Johannes 8:32','John 8:32'], t:['De waarheid maakt vrij','The truth sets free'], x:`
E conhecereis a verdade,|En jullie zullen de waarheid kennen,|And you will know the truth,
e a verdade vos libertará.|en de waarheid zal jullie bevrijden.|and the truth will set you free.` },

{ k:'jo1125', c:'v', m:1, ref:['João 11:25','Johannes 11:25','John 11:25'], t:['De opstanding en het leven','The resurrection and the life'], x:`
Jesus disse-lhe: Eu sou a ressurreição e a vida.|Jezus zei tegen haar: Ik ben de opstanding en het leven.|Jesus said to her: I am the resurrection and the life.
Aquele que crê em mim,|Wie in Mij gelooft,|Whoever believes in me,
ainda que morra, viverá.|zal leven, ook al sterft hij.|even if he dies, will live.` },

{ k:'jo146', c:'v', m:1, ref:['João 14:6','Johannes 14:6','John 14:6'], t:['De weg, de waarheid en het leven','The way, the truth and the life'], x:`
Eu sou o caminho, a verdade e a vida.|Ik ben de weg, de waarheid en het leven.|I am the way, the truth and the life.
Ninguém vem ao Pai,|Niemand komt bij de Vader,|No one comes to the Father,
a não ser por mim.|behalve door Mij.|except through me.` },

{ k:'jo1427', c:'v', ref:['João 14:27','Johannes 14:27','John 14:27'], t:['Mijn vrede geef Ik jullie','My peace I give you'], x:`
A paz eu vos deixo, a minha paz eu vos dou;|Vrede laat Ik jullie na, mijn vrede geef Ik jullie;|Peace I leave you, my peace I give you;
não dou como o mundo dá.|Ik geef niet zoals de wereld geeft.|I do not give as the world gives.
Não se perturbe o vosso coração, nem tenha medo.|Laat je hart niet onrustig worden en niet bang zijn.|Do not let your heart be troubled or afraid.` },

{ k:'rm828', c:'v', m:1, ref:['Romanos 8:28','Romeinen 8:28','Romans 8:28'], t:['Alles werkt mee ten goede','All things work together for good'], x:`
Sabemos que todas as coisas cooperam para o bem|Wij weten dat alle dingen meewerken ten goede|We know that all things work together for the good
daqueles que amam a Deus,|voor hen die van God houden,|of those who love God,
daqueles que são chamados segundo o seu propósito.|voor hen die geroepen zijn volgens zijn plan.|of those who are called according to his purpose.` },

{ k:'rm831', c:'v', m:1, ref:['Romanos 8:31','Romeinen 8:31','Romans 8:31'], t:['Als God voor ons is','If God is for us'], x:`
O que diremos, então, diante destas coisas?|Wat zullen we hier dan op zeggen?|What then shall we say to these things?
Se Deus é por nós,|Als God voor ons is,|If God is for us,
quem será contra nós?|wie zal dan tegen ons zijn?|who will be against us?` },

{ k:'rm838', c:'v', ref:['Romanos 8:38-39','Romeinen 8:38-39','Romans 8:38-39'], t:['Niets scheidt ons van Gods liefde','Nothing separates us from God’s love'], x:`
38) Pois tenho a certeza de que nem a morte, nem a vida,|Want ik ben er zeker van dat niet de dood, niet het leven,|For I am sure that neither death, nor life,
nem anjos, nem principados, nem poderes,|geen engelen, geen machten, geen krachten,|nor angels, nor rulers, nor powers,
nem o presente, nem o futuro,|niet het heden, niet de toekomst,|nor the present, nor the future,
39) nem altura, nem profundeza,|geen hoogte, geen diepte,|nor height, nor depth,
nem qualquer outra criatura|en ook geen enkel ander schepsel|nor any other creature
poderá separar-nos do amor de Deus,|ons kan scheiden van de liefde van God,|will be able to separate us from the love of God,
que está em Cristo Jesus, nosso Senhor.|die er is in Christus Jezus, onze Heer.|which is in Christ Jesus, our Lord.` },

{ k:'co134', c:'v', m:1, ref:['1 Coríntios 13:4-7','1 Korintiërs 13:4-7','1 Corinthians 13:4-7'], t:['Wat liefde is','What love is'], x:`
4) O amor é paciente e é bondoso.|De liefde is geduldig en is vriendelijk.|Love is patient and is kind.
O amor não inveja.|De liefde is niet jaloers.|Love does not envy.
O amor não se vangloria, não se orgulha,|De liefde schept niet op, zij is niet trots,|Love does not boast, it is not proud,
5) não se comporta de maneira inadequada,|zij gedraagt zich niet ongepast,|it does not behave improperly,
não busca os seus próprios interesses,|zij zoekt niet haar eigen belang,|it does not seek its own interests,
não se irrita, não leva em conta o mal;|zij wordt niet boos, zij rekent het kwaad niet aan;|it does not get angry, it keeps no account of evil;
6) não se alegra com a injustiça,|zij is niet blij met onrecht,|it does not rejoice in injustice,
mas alegra-se com a verdade;|maar zij is blij met de waarheid;|but it rejoices in the truth;
7) tudo sofre, tudo crê,|alles verdraagt zij, alles gelooft zij,|it bears all things, it believes all things,
tudo espera, tudo suporta.|alles hoopt zij, alles houdt zij vol.|it hopes all things, it endures all things.` },

{ k:'co1313', c:'v', m:1, ref:['1 Coríntios 13:13','1 Korintiërs 13:13','1 Corinthians 13:13'], t:['Geloof, hoop en liefde','Faith, hope and love'], x:`
Mas agora permanecem a fé, a esperança e o amor,|Maar nu blijven geloof, hoop en liefde bestaan,|But now faith, hope and love remain,
estes três.|deze drie.|these three.
O maior destes é o amor.|De grootste daarvan is de liefde.|The greatest of these is love.` },

{ k:'co517', c:'v', m:1, ref:['2 Coríntios 5:17','2 Korintiërs 5:17','2 Corinthians 5:17'], t:['Een nieuwe schepping','A new creation'], x:`
Portanto, se alguém está em Cristo,|Dus als iemand in Christus is,|So if anyone is in Christ,
é uma nova criação.|is hij een nieuwe schepping.|he is a new creation.
As coisas antigas já passaram.|De oude dingen zijn al voorbij.|The old things have already passed away.
Eis que todas as coisas se tornaram novas.|Zie, alle dingen zijn nieuw geworden.|See, all things have become new.` },

{ k:'gl522', c:'v', m:1, ref:['Gálatas 5:22-23','Galaten 5:22-23','Galatians 5:22-23'], t:['De vrucht van de Geest','The fruit of the Spirit'], x:`
22) Mas o fruto do Espírito é|Maar de vrucht van de Geest is|But the fruit of the Spirit is
amor, alegria, paz,|liefde, blijdschap, vrede,|love, joy, peace,
paciência, benignidade, bondade, fé,|geduld, vriendelijkheid, goedheid, geloof,|patience, kindness, goodness, faith,
23) mansidão e domínio próprio.|zachtmoedigheid en zelfbeheersing.|gentleness and self-control.
Contra tais coisas não há lei.|Tegen zulke dingen bestaat geen wet.|Against such things there is no law.` },

{ k:'ef28', c:'v', ref:['Efésios 2:8','Efeziërs 2:8','Ephesians 2:8'], t:['Gered door genade','Saved by grace'], x:`
Porque pela graça sois salvos, por meio da fé;|Want door genade zijn jullie gered, door het geloof;|For by grace you are saved, through faith;
e isto não vem de vós;|en dat komt niet uit jullie zelf;|and this does not come from you;
é dom de Deus.|het is een geschenk van God.|it is a gift of God.` },

{ k:'fp46', c:'v', ref:['Filipenses 4:6-7','Filippenzen 4:6-7','Philippians 4:6-7'], t:['Maak je geen zorgen','Do not worry'], x:`
6) Não estejais ansiosos por coisa alguma;|Maak je over niets zorgen;|Do not be anxious about anything;
mas em tudo, por meio de orações e súplicas|maar laat in alles, door gebeden en smeekbeden|but in everything, through prayers and pleas
com ações de graças,|met dankzegging,|with thanksgiving,
sejam os vossos pedidos conhecidos por Deus;|jullie vragen bij God bekend worden;|let your requests be known to God;
7) e a paz de Deus, que excede todo o entendimento,|en de vrede van God, die alle begrip te boven gaat,|and the peace of God, which goes beyond all understanding,
guardará os vossos corações e as vossas mentes|zal jullie harten en jullie gedachten bewaren|will guard your hearts and your minds
em Cristo Jesus.|in Christus Jezus.|in Christ Jesus.` },

{ k:'tm17', c:'v', ref:['2 Timóteo 1:7','2 Timoteüs 1:7','2 Timothy 1:7'], t:['Geen geest van angst','Not a spirit of fear'], x:`
Pois Deus não nos deu um espírito de medo,|Want God heeft ons geen geest van angst gegeven,|For God did not give us a spirit of fear,
mas sim de força, de amor e de moderação.|maar wel van kracht, van liefde en van zelfbeheersing.|but of strength, of love and of self-control.` },

{ k:'hb111', c:'v', ref:['Hebreus 11:1','Hebreeën 11:1','Hebrews 11:1'], t:['Wat geloof is','What faith is'], x:`
Ora, a fé é a certeza|Het geloof nu is de zekerheid|Now faith is the certainty
das coisas que se esperam,|van de dingen die men hoopt,|of the things hoped for,
e a prova das coisas que não se veem.|en het bewijs van de dingen die men niet ziet.|and the proof of the things not seen.` },

{ k:'pe57', c:'v', ref:['1 Pedro 5:7','1 Petrus 5:7','1 Peter 5:7'], t:['Hij zorgt voor je','He cares for you'], x:`
Lançando sobre ele toda a vossa ansiedade,|Werp al jullie zorgen op Hem,|Casting all your anxiety on him,
porque ele tem cuidado de vós.|want Hij zorgt voor jullie.|because he takes care of you.` },

{ k:'jh19', c:'v', m:1, ref:['1 João 1:9','1 Johannes 1:9','1 John 1:9'], t:['Hij is trouw en vergeeft','He is faithful and forgives'], x:`
Se confessarmos os nossos pecados,|Als wij onze zonden belijden,|If we confess our sins,
ele é fiel e justo para nos perdoar os pecados|is Hij trouw en rechtvaardig om ons de zonden te vergeven|he is faithful and just to forgive us our sins
e nos purificar de toda a injustiça.|en ons te reinigen van alle onrecht.|and to cleanse us from all injustice.` },

{ k:'ap320', c:'v', m:1, ref:['Apocalipse 3:20','Openbaring 3:20','Revelation 3:20'], t:['Ik sta aan de deur','I stand at the door'], x:`
Eis que estou à porta e bato.|Zie, Ik sta aan de deur en Ik klop.|See, I am at the door and I knock.
Se alguém ouvir a minha voz e abrir a porta,|Als iemand mijn stem hoort en de deur opendoet,|If anyone hears my voice and opens the door,
eu entrarei em sua casa|zal Ik zijn huis binnengaan|I will go into his house
e cearei com ele, e ele comigo.|en Ik zal met hem eten, en hij met Mij.|and I will eat with him, and he with me.` }
];
