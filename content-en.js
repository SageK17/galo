// English layer for content.js. Same order: unit > lesson > line.  English | note
// The Portuguese and the pronunciation come from content.js.
const EN = {
basis:{ t:'Hello and thank you', s:'Greeting, thanking and saying goodbye', les:[
['Greetings',`
Hello
Good morning|You say this until lunch.
Good afternoon|From lunch until it gets dark.
Good evening|Also means 'good night'.
All good?|You simply answer: 'Tudo bem!'
Bye (informal)`],
['Being polite',`
Thank you|A man says obrigado, a woman says obrigada. It depends on who is speaking.
You're welcome
Please
Sorry|To someone you address formally: desculpe.
Yes
No|Also means 'not'.`],
['How are you?',`
How are you?
I'm doing well
And you?
Very well
So-so|Literally: 'more or less'.
Excuse me, may I get past?`],
['Saying goodbye',`
Goodbye
See you later
See you tomorrow
See you on Sunday
Have a nice weekend
Have a good week`]],
gids:`<p><b>Swallow your vowels.</b> In Portugal you hardly hear an <i>e</i> without stress. <i>Boa tarde</i> sounds like “boh-a tard”.</p>
<p><b>The s becomes sh.</b> At the end of a word, the <i>s</i> sounds like “sh” in Portugal: <i>estás</i> → “shtash”.</p>
<p><b>Nasal sounds.</b> With <i>ã</i>, <i>õ</i>, <i>-m</i> and <i>-n</i> the air goes through your nose, as in the French “bon”. You don't pronounce the m or n itself.</p>
<p><b>Obrigado or obrigada?</b> That depends on you: a man always says <i>obrigado</i>, a woman always says <i>obrigada</i>.</p>
<p><b>Reading the pronunciation help.</b> CAPITALS carry the stress. An apostrophe is a vowel you barely hear.</p>
<table><tr><th>You see</th><th>Say it like</th></tr><tr><td>ay</td><td>say</td></tr><tr><td>eh</td><td>bed</td></tr><tr><td>ai</td><td>eye</td></tr><tr><td>oh</td><td>go</td></tr><tr><td>oo</td><td>food</td></tr><tr><td>zh</td><td>the s in measure</td></tr><tr><td>ã, õ, ĩ, ẽ, ũ</td><td>through your nose</td></tr></table>`,
dlg:{ t:'At the door', l:['Hello, good morning!','Good morning! How are you?','I\'m doing well, and you?','Very well, thank you.','See you on Sunday!','See you on Sunday, bye!'] }},

kennis:{ t:'Getting to know each other', s:'Your name, where you are from and asking for help', les:[
['Your name',`
What are you called?
My name is Ana|In Portugal 'me' usually comes after the verb.
What is your name?
Nice to meet you
Likewise
Who are you?`],
['Where are you from?',`
Where are you from?
I'm from the Netherlands|Officially: 'dos Países Baixos'. Almost everyone says Holanda.
I'm from Belgium
I'm from Portugal
Where do you live?
I live near here`],
['Languages',`
I speak Dutch|Officially: 'neerlandês'. Almost everyone says holandês.
Do you speak English?
I speak a little Portuguese
I am learning Portuguese|'Estar a' + verb = doing something right now.
I don't understand
Can you repeat that?`],
['Asking for help',`
More slowly, please
How do you say this?
What does it mean?
I don't know
Do you understand?
Of course`]],
gids:`<p><b>Tu or você?</b> In Portugal you say <i>tu</i> to friends, family and people your own age. To a pastor or an older person you use <i>o senhor</i> (sir) or <i>a senhora</i> (madam).</p>
<p><i>Você</i> also means “you”, but in Portugal it can sound distant. So it is better to say <i>tu</i> yourself.</p>
<table><tr><th>Portuguese</th><th>English</th></tr><tr><td>Tu falas</td><td>You speak</td></tr><tr><td>Chamo-me Ana</td><td>My name is Ana</td></tr><tr><td>Estou a aprender</td><td>I am learning</td></tr></table>
<p><b>I, you, he are often unnecessary.</b> <i>Falo</i> already means “I speak”. You only say <i>eu falo</i> for emphasis.</p>
<p><b>Saying you are English?</b> A man says <i>Sou inglês</i>, a woman <i>Sou inglesa</i>. “I speak English” is <i>Falo inglês</i>.</p>`,
dlg:{ t:'New people', l:['Hello! What are you called?','My name is Ana. And you?','I am Tiago. Nice to meet you!','Likewise. Where are you from?','I\'m from Portugal. Do you speak Portuguese?','I speak a little. More slowly, please.'] }},

welkom:{ t:'Welcome to church', s:'Greeting people and finding your seat', les:[
['The people',`
the church
the pastor|Also means 'shepherd'.
the bishop
the church helper|A volunteer who serves in church and welcomes people.
the brother
the sister`],
['Greeting each other',`
Welcome|Bem-vindo to a man, bem-vinda to a woman.
God bless you|People often answer: 'Amém!'
Amen
The peace of the Lord|A greeting between believers.
Thank God
This is my first time here`],
['Inside',`
the service, the meeting
the altar
the Bible
the door
the chair
Is this seat free?`],
['Practical questions',`
What time does the service start?
It starts at ten o'clock
Can I help?
May I sit here?
Are you coming on Sunday?
See you at the next service`]],
gids:`<p><b>O and a are articles.</b> Masculine words take <i>o</i> (o pastor), feminine words take <i>a</i> (a igreja). Always learn the article together with the word.</p>
<table><tr><th></th><th>the</th><th>a, an</th></tr><tr><td>masculine</td><td>o altar</td><td>um altar</td></tr><tr><td>feminine</td><td>a porta</td><td>uma porta</td></tr><tr><td>plural</td><td>os, as</td><td>uns, umas</td></tr></table>
<p><b>Contractions.</b> Small words melt together: <i>de + o = do</i>, <i>em + o = no</i>, <i>a + a = à</i>. That is why “of the Lord” is <i>do Senhor</i>.</p>
<p><b>Reunião</b> literally means “meeting”, but in church it is simply the service. You will also hear <i>culto</i>.</p>`,
dlg:{ t:'Your first service', l:['Good morning, welcome to the church!','Thank you. This is my first time here.','How nice! Can I help?','What time does the service start?','It starts at ten o\'clock.','May I sit here?','Of course! God bless you.','Amen!'] }},

zijn:{ t:'Being and having', s:'Ser, estar and ter: the three most important verbs', les:[
['Who you are (ser)',`
I am a Christian
You are very nice
She is my friend
We are friends
They are young
It is true`],
['How or where you are (estar)',`
I am here
Where are you?
He is at home
We are ready
I am tired
It is cold today`],
['Having (ter)',`
I have time
Do you have a Bible?
She has two children
We have to go|'Ter de' means 'to have to'. You will also hear 'temos que ir'.
I am hungry|Literally: 'I have hunger'.
I am thirsty`],
['Question words',`
Who?
What?
Where?
When?
Why?|'Porque' without an accent means 'because'.
How much does it cost?`]],
gids:`<p>Portuguese has two words for “to be”. <b>Ser</b> is for what something <i>is</i>: name, origin, character, faith. <b>Estar</b> is for how or where something is <i>now</i>: feelings, place, weather.</p>
<table><tr><th></th><th>ser</th><th>estar</th><th>ter</th></tr><tr><td>eu (I)</td><td>sou</td><td>estou</td><td>tenho</td></tr><tr><td>tu (you)</td><td>és</td><td>estás</td><td>tens</td></tr><tr><td>ele, ela (he, she)</td><td>é</td><td>está</td><td>tem</td></tr><tr><td>nós (we)</td><td>somos</td><td>estamos</td><td>temos</td></tr><tr><td>eles, elas (they)</td><td>são</td><td>estão</td><td>têm</td></tr></table>
<p>To remember it: <i>Sou cristão</i> stays true, <i>estou cansado</i> is gone after a night's sleep.</p>
<p>With <i>você</i> you use the he/she form: <i>você é, você está, você tem</i>.</p>`,
dlg:{ t:'Where are you?', l:['Hello! Where are you?','I am at home. I am tired.','Do you have time today?','Yes, I have time. Why?','We have to go to church!','It is true! When?'] }},

bidden:{ t:'Praying', s:'Words for prayer and the Lord\'s Prayer', les:[
['Words of faith',`
the prayer
faith
the Holy Spirit
Jesus
the Lord|With a small letter: 'sir' or a polite 'you'.
the blessing`],
['Praying together',`
Let us pray
Pray for me
I will pray for you
Close your eyes|To a group: 'Fechem os olhos'.
My God
In the name of Jesus`],
['The Lord\'s Prayer, part 1',`
Our Father, who art in heaven
hallowed be thy name
thy kingdom come
thy will be done
on earth as it is in heaven`],
['The Lord\'s Prayer, part 2',`
give us this day our daily bread
forgive us our debts|You will also hear 'ofensas' instead of 'dívidas'.
as we forgive our debtors
lead us not into temptation
but deliver us from evil`]],
gids:`<p><b>Orar and rezar</b> both mean to pray. In evangelical churches you say <i>orar</i>. <i>Rezar</i> is mostly Catholic.</p>
<p><b>The Lord's Prayer</b> has several translations. The lines in this lesson follow the well-known Protestant text (Mateus 6), so a word here or there may be different in your church.</p>
<p><b>People say tu to God:</b> <i>o teu nome, a tua vontade</i>. You will also hear <i>o Senhor</i>.</p>
<table><tr><th></th><th>masculine</th><th>feminine</th></tr><tr><td>my</td><td>o meu</td><td>a minha</td></tr><tr><td>your</td><td>o teu</td><td>a tua</td></tr><tr><td>our</td><td>o nosso</td><td>a nossa</td></tr></table>`,
dlg:{ t:'Will you pray for me?', l:['Hello, brother. All good?','So-so. Pray for me, please.','Of course! Let us pray. Close your eyes.','In the name of Jesus, amen.','God bless you!','Thank you. I will pray for you.'] }},

familie:{ t:'Family and people', s:'Talking about your family', les:[
['The family',`
the mother
the father
the son
the daughter
the parents
the family`],
['More family',`
the grandmother|Open o, as in 'hot'.
the grandfather|Closed o, as in 'go'.
the husband
the woman, the wife
the cousin (male)
the aunt`],
['People',`
the boy
the girl
the child
the friend
the baby
the people`],
['Telling and asking',`
Do you have brothers or sisters?
I have a brother and a sister
How old are you?
I am twenty years old|In Portuguese you 'have' years.
Are you married?
This is my mother`]],
gids:`<p><b>My, your, his.</b> In Portugal you put an article in front: <i>a minha mãe</i> (literally “the my mother”).</p>
<p><b>Plural.</b> You usually add an <i>s</i>: <i>amigo → amigos</i>. Words ending in <i>-ão</i> often change: <i>oração → orações</i>, but <i>irmão → irmãos</i>.</p>
<p><b>Os pais</b> are your parents. A mixed group always takes the masculine form: <i>os irmãos</i> can be brothers and sisters.</p>`,
dlg:{ t:'This is my mother', l:['Who is she?','This is my mother.','Nice to meet you! Do you have brothers or sisters?','Yes, I have a brother and a sister.','How old are you?','I am twenty years old. And you?'] }},

getal:{ t:'Numbers and time', s:'Counting, days of the week and telling the time', les:[
['One to six',`
one
two|Dois with masculine words, duas with feminine words.
three
four
five
six`],
['Seven and up',`
seven
eight
nine
ten
twenty
hundred`],
['The week',`
Monday|Literally 'second day': the week starts on Sunday.
Tuesday
Wednesday
Thursday
Friday
Saturday
Sunday`],
['What time is it?',`
today
tomorrow
yesterday
now
What time is it?
It is three o'clock
at half past seven|Literally 'seven and a half'.`]],
gids:`<p><b>The days are numbered.</b> Sunday is day one, so Monday is <i>segunda</i> (second), Tuesday <i>terça</i> (third), and so on. In conversation everyone drops <i>-feira</i>: <i>Até quarta!</i></p>
<p><b>Telling the time.</b> <i>São duas horas</i> (it is two o'clock), but <i>É uma hora</i> (it is one o'clock). Half past seven is <i>sete e meia</i>: seven and a half.</p>
<table><tr><th>Number</th><th>Portuguese</th></tr><tr><td>11, 12, 13</td><td>onze, doze, treze</td></tr><tr><td>14, 15, 16</td><td>catorze, quinze, dezasseis</td></tr><tr><td>17, 18, 19</td><td>dezassete, dezoito, dezanove</td></tr><tr><td>30, 40, 50</td><td>trinta, quarenta, cinquenta</td></tr><tr><td>21</td><td>vinte e um</td></tr></table>`,
dlg:{ t:'Making plans', l:['What time is it?','It is three o\'clock.','Are you coming to church on Wednesday?','Yes. What time?','At half past seven.','Okay. See you on Wednesday!'] }},

dienst:{ t:'Following the service', s:'Understand what the pastor says', les:[
['From the Bible',`
the word of God
the Bible verse
the chapter
the psalm
the Gospel
the message`],
['What the pastor asks',`
Everyone, stand up
Everyone, sit down
Open the Bible
Repeat after me
Raise your hands
Sing with us`],
['Parts of the service',`
the praise
the offering
the tithe
the baptism
the Lord's Supper
the fast`],
['Famous Bible words',`
The Lord is my shepherd|Salmo 23:1
I shall not want|Salmo 23:1
God is love|1 João 4:8
Fear not, for I am with you|Isaías 41:10
I can do all things through him who strengthens me|Filipenses 4:13`]],
gids:`<p><b>Instructions to a group</b> usually end in <i>-em</i> or <i>-am</i>: <i>cantem</i> (sing), <i>abram</i> (open), <i>repitam</i> (repeat). When you hear that ending from the pastor, you probably have to do something.</p>
<p><b>Looking up a Bible text.</b> <i>João, capítulo três, versículo dezasseis</i> is John 3:16.</p>
<table><tr><th>Portuguese</th><th>Bible book</th></tr><tr><td>Génesis</td><td>Genesis</td></tr><tr><td>Êxodo</td><td>Exodus</td></tr><tr><td>Salmos</td><td>Psalms</td></tr><tr><td>Provérbios</td><td>Proverbs</td></tr><tr><td>Mateus, Marcos</td><td>Matthew, Mark</td></tr><tr><td>Lucas, João</td><td>Luke, John</td></tr><tr><td>Atos</td><td>Acts</td></tr><tr><td>Apocalipse</td><td>Revelation</td></tr></table>
<p><b>Listening tip:</b> pick out three words you recognise in every service. Look them up at home under Words.</p>`,
dlg:{ t:'During the service', wie:'the pastor', l:['The peace of the Lord! Stand up, please.','Amen!','Open the Bible at Psalm twenty-three.','The Lord is my shepherd, I shall not want.','Repeat after me: God is love.','God is love!'] }},

eten:{ t:'Food and drink', s:'Ordering, at the table and eating together', les:[
['Drinks and breakfast',`
the water
the bread
the coffee
the milk
the juice
the tea`],
['Food',`
the meat
the fish
the rice
the fruit
the cheese
the apple`],
['At the table',`
the breakfast|Literally 'little lunch'.
the lunch
the dinner
the table
the bill
delicious`],
['Ordering and inviting',`
I would like a coffee, please
What do you want to drink?
Do you want to eat with us?
Enjoy your meal!
It is very tasty
The bill, please|You hear 'se faz favor' everywhere in Portugal.`]],
gids:`<p><b>To order politely</b> use <i>queria</i> (I would like). <i>Quero</i> (I want) sounds a bit blunt in Portugal.</p>
<p><b>Coffee in Portugal.</b> A <i>café</i> is a small espresso. With lots of milk in a glass it is called <i>um galão</i>. In Lisbon people also say <i>uma bica</i>.</p>
<p><b>To want (querer)</b></p>
<table><tr><td>eu quero</td><td>I want</td></tr><tr><td>tu queres</td><td>you want</td></tr><tr><td>ele, ela quer</td><td>he, she wants</td></tr><tr><td>nós queremos</td><td>we want</td></tr><tr><td>eles querem</td><td>they want</td></tr></table>`,
dlg:{ t:'Eating after the service', l:['Do you want to eat with us?','Yes, I am hungry!','What do you want to drink?','I would like a juice, please.','Enjoy your meal!','Thank you. It is very tasty!'] }},

doen:{ t:'What do you do?', s:'Common verbs in everyday sentences', les:[
['Verbs 1',`
to speak, to talk
to work
to hear, to listen
to read
to write
to learn`],
['Verbs 2',`
to want
to be able to, can
to go
to come
to do, to make
to know`],
['In sentences',`
I work a lot
What do you do?
I'm going home
I want to learn more
Can you help me?
I like music|When you name what you like, gostar is followed by 'de'.`],
['Right now',`
I am reading the Bible
What are you doing?
We are singing
I am listening
I go to church every Sunday
Today I can't`]],
gids:`<p><b>Regular verbs</b> end in <i>-ar</i>, <i>-er</i> or <i>-ir</i>. Take off the ending and add the new one:</p>
<table><tr><th></th><th>falar</th><th>comer</th><th>abrir</th></tr><tr><td>eu</td><td>falo</td><td>como</td><td>abro</td></tr><tr><td>tu</td><td>falas</td><td>comes</td><td>abres</td></tr><tr><td>ele, ela, você</td><td>fala</td><td>come</td><td>abre</td></tr><tr><td>nós</td><td>falamos</td><td>comemos</td><td>abrimos</td></tr><tr><td>eles, vocês</td><td>falam</td><td>comem</td><td>abrem</td></tr></table>
<p><b>To be …ing.</b> You say this with <i>estar a</i> and the full verb: <i>estou a falar</i> = I am speaking.</p>`,
dlg:{ t:'What are you doing?', l:['What are you doing?','I am reading the Bible.','In Portuguese?','Yes, I want to learn more.','Very good! Do you need help?','Yes. Can you help me?'] }},

geloof:{ t:'Sharing your faith', s:'Giving testimony, encouraging and praising God', les:[
['Big words 1',`
the testimony
the miracle
peace
love
hope
salvation`],
['Big words 2',`
the soul
the heart
the sin
forgiveness
grace
the victory`],
['Giving testimony',`
I believe in God|You will also hear 'acredito em Deus'.
God is faithful
God changed my life
Jesus loves you
I give my life to God
Have faith`],
['Encouraging',`
Glory to God
Hallelujah
God is with you
Everything is possible
Don't give up
Thank you, Lord`]],
gids:`<p><b>Words ending in -ção</b> are almost always feminine and often look like English words ending in -tion: <i>a salvação</i>, <i>a bênção</i>, <i>a tentação</i>. (<i>O coração</i>, the heart, is an exception.)</p>
<p><b>A short testimony</b> has three steps:</p>
<table><tr><td><b>Before</b></td><td>Antes, eu estava triste.</td></tr><tr><td><b>God</b></td><td>Deus mudou a minha vida.</td></tr><tr><td><b>Now</b></td><td>Agora tenho paz.</td></tr></table>
<p>That means: before, I was sad; God changed my life; now I have peace.</p>`,
dlg:{ t:'A testimony', l:['Do you have a testimony?','Yes. God changed my life.','Glory to God! And now?','Now I have peace in my heart.','Hallelujah! Everything is possible.','Amen! God is faithful.'] }},

gevoel:{ t:'How do you feel?', s:'Feelings, health and supporting someone', les:[
['Feelings',`
happy
sad
tired
nervous
ill
calm`],
['About yourself',`
I am happy
I am ill
I have a headache
I am worried
I miss you|Saudade is homesickness and longing at once. English has no exact word for it.
I feel better`],
['Supporting someone',`
How do you feel?
What is the matter?
Get well soon!
Stay strong!
Congratulations!
Don't worry`],
['The body',`
the head
the hand
the eyes
the mouth
the back
the foot`]],
gids:`<p><b>Feelings go with estar:</b> <i>estou feliz, estou triste</i>. Words ending in <i>-o</i> adapt to you: a man is <i>cansado</i>, a woman <i>cansada</i>. Words ending in <i>-e</i> or <i>-z</i> stay the same: <i>doente, feliz</i>.</p>
<p><b>Pain.</b> <i>Dói-me a cabeça</i> literally means “the head hurts me”. In the plural: <i>doem-me as costas</i> (my back hurts).</p>
<p><b>Me and te come after the verb</b> in Portugal, with a hyphen: <i>sinto-me</i>. After <i>não</i>, <i>que</i> and question words they jump in front: <i>não me sinto bem</i>, <i>como te sentes?</i></p>`,
dlg:{ t:'Are you all right?', l:['Hello! What is the matter?','I am ill. I have a headache.','Get well soon! I will pray for you.','Thank you. I already feel better.','Don\'t worry. Stay strong!','God is faithful. See you on Sunday!'] }},

onderweg:{ t:'Getting around', s:'Transport, asking the way and in town', les:[
['Transport',`
the bus
the train
the car
the bicycle
the bus stop
the station`],
['The way',`
on the right
on the left
straight ahead
nearby
far away
the street`],
['Sentences for the road',`
Where is the church?|For fixed places you use 'ficar'.
I am lost
I am going by train
I am on my way
I will be there in ten minutes
Do you need a lift?`],
['Around you',`
the house
the mobile phone
the toilet, the bathroom
the shop
the work
the school`]],
gids:`<p><b>By …</b> Transport goes with <i>de</i>: <i>de comboio, de carro, de autocarro, de bicicleta</i>. Exception: on foot is <i>a pé</i>.</p>
<p><b>To go (ir)</b></p>
<table><tr><td>eu vou</td><td>I go</td></tr><tr><td>tu vais</td><td>you go</td></tr><tr><td>ele, ela vai</td><td>he, she goes</td></tr><tr><td>nós vamos</td><td>we go</td></tr><tr><td>eles vão</td><td>they go</td></tr></table>
<p><b>À or para?</b> <i>Vou à igreja</i>: I'm going to church and coming back. <i>Vou para casa</i>: I'm going home and staying there.</p>`,
dlg:{ t:'The way to church', wie:'a passer-by', l:['Excuse me, where is the church?','It is nearby. Straight ahead and then on the right.','More slowly, please.','Straight ahead… and then on the right.','Now I understand. Thank you very much!','You\'re welcome. Good afternoon!'] }},

tijden:{ t:'Yesterday and tomorrow', s:'Saying what you did and what you are going to do', les:[
['What I did',`
I went to church
I ate well
I spoke with the pastor
I saw a friend
I arrived late
I liked it a lot`],
['Questions about yesterday',`
What did you do yesterday?
Where were you?
Did you understand?
Have you eaten yet?
Not yet
Now I understand`],
['Plans',`
I am going to study tomorrow
I am going to call you
Are you going to the service?
We are going out
It will be all right
next year`],
['When and how often',`
before
afterwards
always
never
sometimes
early`]],
gids:`<p><b>The future is easy:</b> use <i>ir</i> + a full verb, just like “I'm going to …”. <i>Vou orar</i> (I'm going to pray), <i>vamos cantar</i> (we're going to sing).</p>
<p><b>Past tense.</b> One form for both “I spoke” and “I have spoken”:</p>
<table><tr><th></th><th>falar</th><th>comer</th><th>ir / ser</th></tr><tr><td>eu</td><td>falei</td><td>comi</td><td>fui</td></tr><tr><td>tu</td><td>falaste</td><td>comeste</td><td>foste</td></tr><tr><td>ele, ela</td><td>falou</td><td>comeu</td><td>foi</td></tr><tr><td>nós</td><td>falámos</td><td>comemos</td><td>fomos</td></tr><tr><td>eles</td><td>falaram</td><td>comeram</td><td>foram</td></tr></table>
<p><b>Já</b> is a handy little word: <i>já comi</i> = I have already eaten.</p>`,
dlg:{ t:'How was your day?', l:['What did you do yesterday?','I went to church. I liked it a lot.','Did you speak with the pastor?','Not yet. I am going to talk tomorrow.','It will be all right!','Thank you. I am going to call you afterwards.'] }},

brpt:{ t:'Typically Portugal', s:'Words and exclamations you hear every day in Portugal', les:[
['Clothes and at home',`
the fridge
the ice cream
the jumper
the suit
the trousers
the screen`],
['In daily life',`
the team
the password
the address
the butcher's
the zebra crossing
the cup`],
['Exclamations',`
Cool!
Okay
Yes, exactly|Portuguese people say this all day long.
Hello? (on the phone)|Literally 'am I (there)?'
Definitely
We are going`],
['Short sentences',`
You are (from 'ser')
I love you
Tell me
Give me a minute
Call me
We'll see each other later`]],
gids:`<p><b>Exclamations.</b> You hear these all day long in Portugal:</p>
<table><tr><th>Portuguese</th><th>When</th></tr><tr><td>Fixe!</td><td>you like something</td></tr><tr><td>Está bem</td><td>you are fine with it</td></tr><tr><td>Pois é</td><td>you agree with someone</td></tr><tr><td>Estou?</td><td>you answer the phone</td></tr></table>
<p><b>Me and te go at the end.</b> In an ordinary sentence they come after the verb, with a hyphen: <i>amo-te</i>, <i>diz-me</i>, <i>liga-me</i>. After <i>não</i> they come before it: <i>não te preocupes</i>.</p>`,
dlg:{ t:'Chatting after the service', wie:'Beatriz', l:['Hello! Is everything all right with you?','All good! And you?','Me too! Are you going by bus?','Yes, I am going by bus.','Cool! See you on Sunday.','Okay! See you on Sunday.'] }},

dienen:{ t:'Serving together', s:'Joining in, helping and chatting after the service', les:[
['Joining in',`
the youth group
the volunteer
the help
the invitation
the choir
the event`],
['Helping and inviting',`
I want to serve God
Do you all need help?
May I bring a friend?
You are invited
Let's go together
Count on me`],
['After the service',`
I liked the message
The service was very good
Can you explain this?
May I speak with the pastor?
Can you pray with me?
I need a prayer`],
['Staying warm',`
I am learning, speak slowly
Correct me, please
You already speak very well!
A good week to everyone
May God bless your family
See you on Sunday, God willing`]],
gids:`<p><b>May I, can you?</b> <i>Posso …?</i> is “may I?” or “can I?”. <i>Podes …?</i> is “can you?”. Add a full verb and you have a polite question.</p>
<p><b>To the pastor</b> you politely say <i>Pastor, pode orar comigo?</i> (so <i>pode</i> instead of <i>podes</i>).</p>
<p><b>The fastest way to learn:</b> agree with one person in church that you will speak only Portuguese for the first five minutes after the service. Start with <i>Estou a aprender, fala devagar</i> and <i>Corrige-me, por favor</i>.</p>`,
dlg:{ t:'Chatting afterwards', l:['Did you like the service?','Yes, I liked the message.','You already speak Portuguese very well!','Thank you! I am learning. Do you all need help?','Yes! Are you coming to the youth group on Saturday?','Count on me. May I bring a friend?','Of course! See you on Saturday, God willing.','Amen. A good week to everyone!'] }}
};
