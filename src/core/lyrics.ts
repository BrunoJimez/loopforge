/**
 * Seeded lyric sketch generator.
 *
 * Every composition is a pure function of (seed, genre, theme, language), so
 * the same seed always rebuilds the same lyrics. Lines come from hand-written
 * couplet pools with a few slots ({tema}) filled from the user's theme.
 */

export type LyricLanguage = 'pt' | 'en' | 'es';
export type LyricGenre =
  | 'rap'
  | 'trap'
  | 'drill'
  | 'boombap'
  | 'mpb'
  | 'sertanejo'
  | 'funk'
  | 'rock'
  | 'reggaeton'
  | 'hiphop'
  | 'pop'
  | 'dance'
  | 'reggae';

export interface LyricOptions {
  genre: LyricGenre;
  theme?: string;
  language: LyricLanguage;
  seed?: number;
}

export interface LyricSection {
  kind: 'hook' | 'verse' | 'bridge';
  label: string;
  lines: string[];
}

export interface LyricComposition {
  seed: number;
  title: string;
  genre: LyricGenre;
  genreLabel: string;
  theme: string;
  language: LyricLanguage;
  sections: LyricSection[];
  text: string;
}

export const LYRIC_LANGUAGES: { id: LyricLanguage; label: string }[] = [
  { id: 'pt', label: 'Português' },
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
];

export const LYRIC_GENRES: { id: LyricGenre; label: string; hint: string }[] = [
  { id: 'rap', label: 'Rap', hint: 'verso livre, cadência falada' },
  { id: 'trap', label: 'Trap', hint: '808, ad-libs e espaço' },
  { id: 'drill', label: 'Drill', hint: 'rima deslizante e clima frio' },
  { id: 'boombap', label: 'Boom bap', hint: 'sample, poeira e punchline' },
  { id: 'hiphop', label: 'Hip Hop', hint: 'cadência no meio do compasso' },
  { id: 'mpb', label: 'MPB', hint: 'imagem, refrão e mar' },
  { id: 'sertanejo', label: 'Sertanejo', hint: 'modão, saudade e viola' },
  { id: 'funk', label: 'Funk', hint: 'baile, repetição e suingue' },
  { id: 'pop', label: 'Pop', hint: 'refrão largo e gancho simples' },
  { id: 'rock', label: 'Rock', hint: 'riff, parede de guitarra e grito' },
  { id: 'dance', label: 'Dance', hint: 'drop, repetição e pista' },
  { id: 'reggaeton', label: 'Reggaeton', hint: 'dembow, desejo e noite' },
  { id: 'reggae', label: 'Reggae', hint: 'one drop, sol e resistência' },
];

const GENRE_LABEL: Record<LyricGenre, string> = {
  rap: 'Rap',
  trap: 'Trap',
  drill: 'Drill',
  boombap: 'Boom bap',
  hiphop: 'Hip Hop',
  mpb: 'MPB',
  sertanejo: 'Sertanejo',
  funk: 'Funk',
  pop: 'Pop',
  rock: 'Rock',
  dance: 'Dance',
  reggaeton: 'Reggaeton',
  reggae: 'Reggae',
};

const VERSE_LINES: Record<LyricGenre, number> = {
  rap: 8,
  trap: 6,
  drill: 6,
  boombap: 8,
  hiphop: 8,
  mpb: 6,
  sertanejo: 6,
  funk: 6,
  pop: 6,
  rock: 6,
  dance: 4,
  reggaeton: 6,
  reggae: 6,
};

const STRUCTURES: Record<LyricGenre, LyricSection['kind'][]> = {
  rap: ['hook', 'verse', 'hook', 'verse', 'hook'],
  trap: ['hook', 'verse', 'hook', 'verse', 'hook'],
  drill: ['hook', 'verse', 'hook', 'verse', 'hook'],
  boombap: ['hook', 'verse', 'hook', 'verse', 'bridge', 'hook'],
  hiphop: ['hook', 'verse', 'hook', 'verse', 'bridge', 'hook'],
  mpb: ['hook', 'verse', 'hook', 'verse', 'bridge', 'hook'],
  sertanejo: ['hook', 'verse', 'hook', 'verse', 'bridge', 'hook'],
  funk: ['hook', 'verse', 'hook', 'verse', 'hook'],
  pop: ['hook', 'verse', 'hook', 'verse', 'bridge', 'hook'],
  rock: ['hook', 'verse', 'hook', 'verse', 'bridge', 'hook'],
  dance: ['hook', 'verse', 'hook', 'verse', 'hook'],
  reggaeton: ['hook', 'verse', 'hook', 'verse', 'hook'],
  reggae: ['hook', 'verse', 'hook', 'verse', 'bridge', 'hook'],
};

function makeRandom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length) % items.length];
}

interface Pack {
  defaults: string[];
  titles: string[];
  hooks: Record<LyricGenre, string[]>;
  couplets: string[];
  genreCouplets: Partial<Record<LyricGenre, string[]>>;
  bridges: string[];
  labels: { hook: string; refrain: string; verse: string; bridge: string };
}

const PT: Pack = {
  defaults: [
    'a cidade que não dorme',
    'saudade de quem ficou',
    'correr atrás do sonho',
    'o primeiro amor',
    'fé em meio ao caos',
    'dinheiro, rua e família',
    'a noite de São Paulo',
    'recomeçar do zero',
  ],
  titles: ['{tema} em loop', 'Caderno: {tema}', '{tema} na veia', 'Sobre {tema}', 'Semente: {tema}'],
  hooks: {
    rap: [
      'Não é só sobre {tema}, é sobre o que eu virei|Cada linha que eu solto é um pedaço do que eu sonhei|Se a memória pesa, a rima me segura|Transformo o que doeu em batida que cura',
      'Eu escrevo {tema} no meio do caos|Se o mundo não escuta, o meu verso é a voz|Cada sílaba é tijolo, cada pausa é suor|E o que era ferida virou labirinto de cor',
    ],
    trap: [
      '{tema} no pulso, diamante no olhar|Eu conto em verso o que a rua me dá|Se o beat é o cavalo, minha voz é o freio|Eu vim pra tomar o que é meu, sem receio',
      'Cem mil na cabeça, {tema} na veia|A noite é comprida, a ambição é cadeia|Se me perguntam de onde eu vim|Eu aponto pro beat e digo: é daqui',
    ],
    drill: [
      '{tema} na cabeça, o olhar de quem viu|Cada verso é um tiro que o silêncio abriu|Não peço licença, eu chego e componho|A rua é a escola, o beat é o sonho',
      'Passo pela esquina e o frio me conhece|{tema} me segue, a saudade não esquece|Falo baixo no mic, mas a rima é trovão|Quem ouviu minha história não esquece o refrão',
    ],
    boombap: [
      'Sobre {tema} eu escrevo no caderno|Cada página um passo, cada rima um inferno|Mas se o groove me chama, eu atendo na hora|Boom bap na veia, a memória não chora',
      'Amarro {tema} num compasso de vinil|O que era pesadelo virou verso de abril|Se o tempo é um sample, eu recorto o melhor|E devolvo pro mundo um pedaço do amor',
    ],
    mpb: [
      'O que eu sei de {tema} cabe num refrão|Voa com o vento, volta como canção|Se a saudade aperta, eu deixo ela dançar|Que o tempo é maestro e eu vim pra cantar',
      'A luz da varanda desenha {tema}|O mar guarda a rima, a noite é poema|Se é dor ou é festa, eu não vou separar|Eu abro a janela e deixo o mundo entrar',
    ],
    sertanejo: [
      'Falo de {tema} com o peito na mão|É modão de verdade, não é ilusão|Se a viola chora, eu choro também|Mas amar de novo é o que me faz bem',
      '{tema} na estrada, poeira e cansaço|Levo teu nome colado no abraço|Se a lua é de ouro e o céu é de papel|Eu volto pra casa no meio do mel',
    ],
    funk: [
      'É sobre {tema}, é sobre o que nós vive|O baile não pergunta, o beat me descreve|Se tu me vê na pista é porque eu sou daqui|Chego chegando e não peço pra ficar aqui',
      'Tem {tema} no ar, tem suor na parede|A massa não para, ninguém se arrepende|Se o grave é o rei, eu sou a coroa|Bota mais um e joga na pessoa',
    ],
    hiphop: [
      'Hoje {tema} é o que eu carrego no caderno|Cada rima é um degrau, cada verso é um caderno|Se o beat é a rua, eu ando no meio|Não vendo o meu suor por um preço pequeno',
      'No meio do compasso eu coloco {tema}|A batida é minha casa, a palavra é o tema|Quem fala que eu mudei não ouviu a metade|Eu continuo o mesmo, só mudei de cidade',
    ],
    pop: [
      'Toda vez que eu penso em {tema} eu canto|É um refrão que não sai do meu espelho|Se a luz acende, o mundo fica pequeno|E eu danço no meio do meu próprio desenho',
      '{tema} no rádio, a janela aberta|A cidade inteira canta a mesma letra|Se o amor é pop, eu quero a melodia|Que fica na cabeça o resto do dia',
    ],
    rock: [
      'Eu grito {tema} em cima do riff|A parede de som não pede motivo|Se a guitarra fala, o peito responde|E o que estava guardado vira fogo vivo',
      '{tema} na distorção, no meio da poeira|A estrada é longa, mas a banda é inteira|Se o amp explode, eu explodo junto|Cada acorde é um soco no escuro do mundo',
    ],
    dance: [
      'Quando o drop cai, {tema} me chama|As mãos pro alto, a pista é uma cama|Se o mundo girar, eu giro mais forte|A noite é minha e não tem outra porte',
      '{tema} na batida, o chão vibrando|O amor é um loop que eu deixo tocando|Se liga o som, eu perco a razão|Dance dance dance até o amanhecer no chão',
    ],
    reggaeton: [
      '{tema} na madrugada, o dembow me chama|A tua cintura é o que o beat reclama|Se a noite é quente, eu não vou embora|Fico contigo até o sol ir embora',
      'Dançando {tema} colada em mim|O ritmo do porto não tem fim|Se o grave batendo parede e coração|Eu quero essa música na tua mão',
    ],
    reggae: [
      '{tema} no sol, na beira do mar|A vida é curta, eu quero é cantar|Se a opressão pesa, o som é escudo|Um povo com voz nunca fica mudo',
      'O one drop bate e {tema} responde|A fumaça sobe e o mundo se esconde|Se plantou amor, vai colher canção|Roots, cultura e revolução',
    ],
  },
  couplets: [
    'A rua me ensinou a não parar no meio do caminho|Cada cicatriz que eu carrego virou parte do meu ninho',
    'Eu venho do corre, da fila e do suor|Se hoje eu brilho é porque eu não esqueci o valor',
    'Sem tempo pra desculpa, sem pausa pra lamentar|Quem ficou no meio da subida aprendeu a tropeçar',
    'O beat é a base, a mente é o alicerce|Enquanto uns desistem, a minha voz permanece',
    'De onde eu vim ninguém acreditava|Hoje a minha história é a que a rua canta e grava',
    'Caneta no caderno, o peito no compasso|Se o mundo fecha a porta, eu invento outro espaço',
    'Não é sobre chegar, é sobre como eu voltei|Cada tombo dessa vida virou verso que eu cantei',
    'O silêncio me ensinou a escolher cada palavra|Hoje o que era grito virou groove que não trava',
    'Se a noite foi longa, o amanhecer é meu|Ninguém me deu o mapa, eu desenhei o que é meu',
    'Eu não vim pra disputar migalha de atenção|Vim ocupar o espaço que negaram pro meu chão',
    'Tem gente que só aparece quando o show começa|Eu tô no ensaio, no erro, na queda e na promessa',
    'A vida é sample, eu recorto o que me faz|Transformo dor em groove e devolvo em paz',
    'Meu verso é tijolo, minha voz é cimento|Levanto o que caiu com o tempo que eu não lamento',
    'No bolso pouco dinheiro, na cabeça muita ideia|A rima é a ponte entre a favela e a plateia',
  ],
  genreCouplets: {
    trap: [
      'Bolso cheio de sonho, pente cheio de flow|Quem duvidou da minha história hoje canta o meu show',
      '808 no peito, a mente no espaço|Gasto o que ganhei, mas não gasto o que eu passo',
    ],
    drill: [
      'Passo pela rua e o silêncio me segue|Cada esquina guarda um nome que não morre',
      'Olhar gelado, coração no congelador|Mas quando o beat cai, eu viro calor',
    ],
    boombap: [
      'Vinil na veia, poeira no caixote|A alma do groove é o meu alicate',
      'Microfone velho, fita cassete|O tempo não apaga o que a rima promete',
    ],
    mpb: [
      'O mar guardou a minha canção|A areia escreveu teu nome no chão',
      'Luz de vela, saudade na varanda|O tempo passa e a saudade não anda',
    ],
    sertanejo: [
      'A saudade bateu na porta com teu cheiro|Deixei a janela aberta pro teu retrato no espelho',
      'Modão de dor, viola no chiado|Coração de boi, mas peito apaixonado',
    ],
    funk: [
      'Tá todo mundo no grau, o baile não para|Se tu olha pra mim, eu já sei a tua cara',
      'Grave na caixa, a pista no chão|Quem veio pra dançar não pede permissão',
    ],
  },
  bridges: [
    'Se o mundo girar, eu giro junto|Mas não solto o meu compasso nem por um segundo',
    'Entre o grito e o silêncio, eu escolho a canção|É o único lugar onde eu tenho a razão',
    'Se a sorte é um dado, eu jogo de novo|Não nasci pra ser menos, nasci pra ser povo',
  ],
  labels: { hook: 'GANCHO', refrain: 'REFRÃO', verse: 'VERSO', bridge: 'PONTE' },
};

const EN: Pack = {
  defaults: [
    'the city that never sleeps',
    'missing someone who left',
    'chasing the dream',
    'first love',
    'faith in the middle of chaos',
    'money, streets and family',
    'a long night in the city',
    'starting over from zero',
  ],
  titles: ['{tema} on repeat', 'Notes on {tema}', '{tema} in my veins', 'About {tema}', 'Seed: {tema}'],
  hooks: {
    rap: [
      "It's not just about {tema}, it's about what I became|Every line that I write is a piece of the flame|If memory gets heavy, the rhythm holds me tight|I turn what hurt me into drums in the night",
      'I write {tema} in the middle of the noise|If the world does not listen, my verse is the voice|Every syllable a brick, every pause a scar|And what was a wound became a map of where we are',
    ],
    trap: [
      '{tema} on my wrist, the rest is a show|I put the whole block in a verse and it flows|If the beat is a horse, then my voice is the rain|I came for what is mine and I will not explain',
      'A hundred in the pocket, {tema} in my head|The night is long and the ambition is fed|If they ask where I came from, I point at the beat|Say: that is my address, that is my street',
    ],
    drill: [
      '{tema} in my head, the look of a kid|Every verse is a shot that the silence hid|I do not ask permission, I show up and I write|The street is the school and the beat is the light',
      'Cold on the corner, the winter knows my name|{tema} follows me, the memory is the same|I speak low on the mic but the rhyme is a storm|Who heard my story keeps the hook warm',
    ],
    boombap: [
      'I write about {tema} on a napkin at night|Every page is a step, every rhyme is a fight|When the groove calls my name, I answer on time|Boom bap in my blood, I do not need a sign',
      'I tie {tema} to a vinyl heartbeat|What was a nightmare became a summer street|If time is a sample, I cut the best part|And give it back to the world as a piece of art',
    ],
    mpb: [
      'What I know of {tema} fits in a song|It flies with the wind and it brings me along|If the longing gets loud, I let it dance slow|The tempo is the teacher and I am here for the show',
      'The light on the porch draws {tema} in sand|The sea keeps the rhyme, the night holds my hand|If it is grief or a party, I will not divide|I open the window and let the world inside',
    ],
    sertanejo: [
      'I sing about {tema} with my chest open wide|It is a country love song, I got nothing to hide|If the guitar cries, I cry with it too|But loving again is what gets me through',
      '{tema} on the highway, dust in the rear|I carry your name like a song in my ear|If the moon is made of gold and the sky is paper|I will fold it in a letter and bring it home later',
    ],
    funk: [
      "It's about {tema}, it's about what we live|The party does not ask, the beat is what I give|If you see me on the floor, I belong to this place|I show up, I show out, and I leave with a trace",
      '{tema} in the air, sweat on the wall|The crowd does not stop and nobody falls|If the bass is the king, I am wearing the crown|Turn it up one more time and let it go down',
    ],
    hiphop: [
      'Today {tema} is what I carry in my pad|Every rhyme is a stair, every verse is a map|If the beat is the block, I walk in the middle|I do not sell my sweat for a price that is little',
      'In the middle of the bar I put {tema} on the line|The drum is my house and the word is my sign|They say that I changed but they heard just a part|I am the same kid, just a different chart',
    ],
    pop: [
      'Every time I think of {tema} I sing|It is a hook that stays in my mirror|If the light comes on, the world gets smaller|And I dance in the middle of my own drawing',
      '{tema} on the radio, the window wide open|The whole city sings the same words unspoken|If love is pop, I want the melody|That stays in your head for the rest of the day',
    ],
    rock: [
      'I scream {tema} on top of the riff|The wall of sound does not need a reason|If the guitar speaks, the chest answers|And what was locked away turns into living fire',
      '{tema} in the distortion, in the middle of dust|The road is long but the band is whole|If the amp explodes, I explode with it|Every chord is a punch in the dark of the world',
    ],
    dance: [
      'When the drop hits, {tema} calls my name|Hands in the air, the floor is a bed|If the world spins, I spin even harder|The night is mine and there is no other door',
      '{tema} in the beat, the ground is shaking|Love is a loop that I keep on playing|Turn up the sound, I lose my mind|Dance dance dance till the morning light',
    ],
    reggaeton: [
      '{tema} at midnight, the dembow is calling|Your waist is what the beat keeps wanting|If the night is hot, I am not leaving|I stay with you until the sun starts grieving',
      'Dancing {tema} pressed against me|The rhythm of the port will never end|If the bass hits the wall and the heart in between|I want this song inside your hand',
    ],
    reggae: [
      '{tema} in the sun, by the edge of the sea|Life is short, I just want to sing|If oppression is heavy, the sound is a shield|A people with a voice will never be still',
      'The one drop hits and {tema} replies|The smoke rises up and the world hides|If you planted love, you harvest a song|Roots, culture and revolution',
    ],
  },
  couplets: [
    'The street taught me never to stop halfway|Every scar I carry turned into my DNA',
    'I came from the line, from the sweat and the grind|If I shine now, it is because I kept my mind',
    'No time for excuses, no pause for regret|Every step that I took is a bet I do not forget',
    'The beat is the floor and my mind is the wall|When they counted me out, I answered the call',
    'Nobody believed when I started this race|Now my story is the one that they play in my place',
    'Pen on the paper, the pulse in the drum|If the world closed the door, I made my own sun',
    'It is not about arriving, it is about how I returned|Every fall in this life is a verse that I earned',
    'Silence taught me to choose every word|What was a scream is a groove that is heard',
    'If the night was long, the morning is mine|Nobody gave me a map, I drew the line',
    'I did not come to fight for a crumb of attention|I came to take the space that they denied my section',
    'Some people only show up when the show starts|I am in the rehearsal, the mistake, the fall and the art',
    'Life is a sample, I cut what I need|I turn pain into groove and I plant a new seed',
    'My verse is a brick and my voice is cement|I rebuild what fell with the time that I spent',
    'Little cash in my pocket, big dreams in my sight|The rhyme is the bridge from the block to the light',
  ],
  genreCouplets: {
    trap: [
      'Pocket full of dreams, clip full of flow|The ones who doubted my story now come to my show',
      '808 in my chest, my mind in the sky|I spend what I earned but I do not spend why',
    ],
    drill: [
      'I walk through the block and the silence follows|Every corner keeps a name that never hollows',
      'Cold eyes, heart in the freezer|But when the beat drops, I turn into a believer',
    ],
    boombap: [
      'Vinyl in my veins, dust on the crate|The soul of the groove is my favorite weight',
      'Old microphone, a tape that still spins|Time cannot erase what the rhyme begins',
    ],
    mpb: [
      'The sea kept my song in its hand|The sand wrote your name on the land',
      'Candlelight, longing on the porch|Time walks on and the longing holds the torch',
    ],
    sertanejo: [
      'The longing knocked at my door with your scent|I left the window open for your photograph',
      'A sad country song, the guitar in the smoke|A cowboy heart but a chest that is broke',
    ],
    funk: [
      'Everybody in the groove, the party does not stop|If you look at me, I already know your top',
      'Bass in the box, the floor in the air|Who came here to dance does not need a chair',
    ],
  },
  bridges: [
    'If the world spins, I spin along|But I will not drop my compass for a song',
    'Between the shout and the silence, I choose the tune|It is the only place where I am the moon',
    'If luck is a dice, I roll it again|I was not born to be less, I was born to be men',
  ],
  labels: { hook: 'HOOK', refrain: 'CHORUS', verse: 'VERSE', bridge: 'BRIDGE' },
};

const ES: Pack = {
  defaults: [
    'la ciudad que no duerme',
    'extrañar a quien se fue',
    'correr detrás del sueño',
    'el primer amor',
    'fe en medio del caos',
    'dinero, calle y familia',
    'una noche larga en la ciudad',
    'volver a empezar de cero',
  ],
  titles: ['{tema} en loop', 'Cuaderno: {tema}', '{tema} en las venas', 'Sobre {tema}', 'Semilla: {tema}'],
  hooks: {
    rap: [
      'No es solo sobre {tema}, es sobre lo que seré|Cada verso que escribo es un trozo de mi fe|Si la memoria pesa, el ritmo me sostiene|Convierto lo que dolió en lo que me mantiene',
      'Escribo {tema} en medio del ruido|Si el mundo no escucha, mi verso es el sonido|Cada sílaba es ladrillo, cada pausa es sudor|Y lo que era herida se volvió mapa de color',
    ],
    trap: [
      '{tema} en la muñeca, lo demás es detalle|Cuento en un verso lo que me vale|Si el beat es el caballo, mi voz es el freno|Vine por lo mío y no pido permiso, nene',
      'Cien mil en la cabeza, {tema} en la piel|La noche es larga y la ambición es fiel|Si me preguntan de dónde vengo|Señalo el beat y digo: de ahí me mantengo',
    ],
    drill: [
      '{tema} en la frente, la mirada de quien vio|Cada verso es un tiro que el silencio calló|No pido permiso, llego y compongo|La calle es escuela, el beat es el fondo',
      'Paso por la esquina y el frío me conoce|{tema} me sigue, la memoria no se desconoce|Hablo bajo al micrófono, pero la rima es trueno|Quien oyó mi historia no olvida el estreno',
    ],
    boombap: [
      'Sobre {tema} escribo en el cuaderno|Cada página un paso, cada rima un infierno|Pero si el groove me llama, respondo al momento|Boom bap en la sangre, no pido consentimiento',
      'Ato {tema} a un compás de vinilo|Lo que era pesadilla se volvió verso de abril|Si el tiempo es un sample, recorto lo mejor|Y devuelvo al mundo un pedazo de amor',
    ],
    mpb: [
      'Lo que sé de {tema} cabe en un refrán|Vuela con el viento, vuelve como canción|Si la saudade aprieta, la dejo bailar|Que el tiempo es maestro y yo vine a cantar',
      'La luz de la ventana dibuja {tema}|El mar guarda la rima, la noche es poema|Si es dolor o es fiesta, no lo voy a separar|Abro la ventana y dejo el mundo entrar',
    ],
    sertanejo: [
      'Hablo de {tema} con el pecho en la mano|Es una canción de verdad, no es un engaño|Si la guitarra llora, yo lloro también|Pero amar de nuevo es lo que me hace bien',
      '{tema} en la carretera, polvo y cansancio|Llevo tu nombre pegado al abrazo|Si la luna es de oro y el cielo es papel|Vuelvo a casa en medio de la miel',
    ],
    funk: [
      'Es sobre {tema}, es sobre lo que vivimos|La fiesta no pregunta, el beat es lo que dimos|Si me ves en la pista, es porque soy de aquí|Llego con todo y no me voy de ahí',
      'Hay {tema} en el aire, hay sudor en la pared|La masa no para, nadie se queda de pie|Si el grave es el rey, yo soy la corona|Sube uno más y que se caiga la persona',
    ],
    hiphop: [
      'Hoy {tema} es lo que llevo en el cuaderno|Cada rima es un escalón, cada verso un invierno|Si el beat es la calle, camino en el medio|No vendo mi sudor por un precio pequeño',
      'En medio del compás pongo {tema} en la línea|El tambor es mi casa, la palabra es mi signo|Dicen que cambié pero oyeron la mitad|Soy el mismo pibe, solo cambié de ciudad',
    ],
    pop: [
      'Cada vez que pienso en {tema} yo canto|Es un estribillo que no sale del espejo|Si la luz se enciende, el mundo se hace chico|Y bailo en el medio de mi propio dibujo',
      '{tema} en la radio, la ventana abierta|La ciudad entera canta la misma letra|Si el amor es pop, yo quiero la melodía|Que se queda en la cabeza todo el día',
    ],
    rock: [
      'Grito {tema} encima del riff|La pared de sonido no pide motivo|Si la guitarra habla, el pecho responde|Y lo que estaba guardado se vuelve fuego vivo',
      '{tema} en la distorsión, en medio del polvo|La ruta es larga, pero la banda es toda|Si el ampli explota, exploto con él|Cada acorde es un golpe en lo oscuro del mundo',
    ],
    dance: [
      'Cuando cae el drop, {tema} me llama|Las manos arriba, la pista es mi cama|Si el mundo gira, yo giro más fuerte|La noche es mía y no hay otra puerta',
      '{tema} en la batida, el suelo vibrando|El amor es un loop que dejo sonando|Sube el sonido, pierdo la razón|Baila baila baila hasta que salga el sol',
    ],
    reggaeton: [
      '{tema} de madrugada, el dembow me llama|Tu cintura es lo que el beat reclama|Si la noche es caliente, no me voy ahora|Me quedo contigo hasta que el sol se vaya',
      'Bailando {tema} pegada a mí|El ritmo del puerto no tiene fin|Si el grave golpea la pared y el corazón|Quiero esta canción dentro de tu mano',
    ],
    reggae: [
      '{tema} al sol, a la orilla del mar|La vida es corta, yo quiero cantar|Si la opresión pesa, el sonido es escudo|Un pueblo con voz nunca queda mudo',
      'El one drop suena y {tema} responde|El humo sube y el mundo se esconde|Si sembraste amor, cosecharás canción|Roots, cultura y revolución',
    ],
  },
  couplets: [
    'La calle me enseñó a no parar a mitad|Cada cicatriz que llevo es parte de mi verdad',
    'Vengo del esfuerzo, de la fila y del sudor|Si hoy brillo es porque no olvidé el valor',
    'Sin tiempo para excusas, sin pausa para llorar|Quien quedó en la subida aprende a tropezar',
    'El beat es la base, la mente es el cimiento|Mientras unos se van, mi voz es el viento',
    'De donde vengo nadie creía|Hoy mi historia es la que la calle canta y guía',
    'Pluma en el cuaderno, el pecho en el compás|Si el mundo cierra la puerta, yo invento un lugar más',
    'No es llegar, es cómo regresé|Cada caída de esta vida es un verso que canté',
    'El silencio me enseñó a elegir cada palabra|Hoy lo que era grito es un groove que no se traba',
    'Si la noche fue larga, el amanecer es mío|Nadie me dio el mapa, yo dibujé el río',
    'No vine a pelear por migajas de atención|Vine a ocupar el espacio que negaron a mi nación',
    'Hay gente que aparece cuando empieza el show|Yo estoy en el ensayo, en el error y en la voz',
    'La vida es un sample, recorto lo que me hace|Convierto el dolor en groove y lo devuelvo en paz',
    'Mi verso es ladrillo, mi voz es cemento|Levanto lo que cayó con el tiempo que no lamento',
    'Poco dinero en el bolsillo, mucha idea en la cabeza|La rima es el puente entre el barrio y la mesa',
  ],
  genreCouplets: {
    trap: [
      'Bolsillo lleno de sueños, el peine lleno de flow|Quien dudó de mi historia hoy canta mi show',
      '808 en el pecho, la mente en el espacio|Gasto lo que gané, pero no gasto el paso',
    ],
    drill: [
      'Paso por la calle y el silencio me sigue|Cada esquina guarda un nombre que no muere',
      'Mirada fría, corazón en el congelador|Pero cuando cae el beat, me convierto en calor',
    ],
    boombap: [
      'Vinilo en la sangre, polvo en el cajón|El alma del groove es mi mejor canción',
      'Micrófono viejo, cinta de cassette|El tiempo no borra lo que la rima promete',
    ],
    mpb: [
      'El mar guardó mi canción|La arena escribió tu nombre en el corazón',
      'Luz de vela, saudade en el balcón|El tiempo pasa y la saudade no da razón',
    ],
    sertanejo: [
      'La saudade golpeó la puerta con tu olor|Dejé la ventana abierta para tu retrato y mi dolor',
      'Canción de dolor, guitarra en el humo|Corazón de vaquero, pero pecho sin rumbo',
    ],
    funk: [
      'Todo el mundo en el grado, la fiesta no para|Si me miras, ya sé tu cara',
      'Grave en la caja, la pista en el suelo|Quien vino a bailar no pide permiso al cielo',
    ],
  },
  bridges: [
    'Si el mundo gira, yo giro también|Pero no suelto mi compás por un querer',
    'Entre el grito y el silencio, elijo la canción|Es el único lugar donde tengo la razón',
    'Si la suerte es un dado, lo tiro otra vez|No nací para ser menos, nací para ser tres',
  ],
  labels: { hook: 'ESTRIBILLO', refrain: 'CORO', verse: 'VERSO', bridge: 'PUENTE' },
};

const PACKS: Record<LyricLanguage, Pack> = { pt: PT, en: EN, es: ES };

function fill(text: string, theme: string) {
  return text.replace(/\{tema\}/g, theme);
}

function uniquePick<T>(items: T[], random: () => number, used: Set<number>): T {
  if (used.size >= items.length) used.clear();
  for (let attempt = 0; attempt < items.length * 3; attempt++) {
    const index = Math.floor(random() * items.length) % items.length;
    if (!used.has(index)) {
      used.add(index);
      return items[index];
    }
  }
  for (let index = 0; index < items.length; index++) {
    if (!used.has(index)) {
      used.add(index);
      return items[index];
    }
  }
  return items[0];
}

export function generateLyrics(options: LyricOptions): LyricComposition {
  const seed = Number.isFinite(options.seed) ? (options.seed! >>> 0) : (Math.random() * 0xffffffff) >>> 0;
  const random = makeRandom(seed);
  const pack = PACKS[options.language] ?? PT;
  const genre = options.genre in pack.hooks ? options.genre : 'rap';
  const theme = (options.theme || '').trim() || pick(pack.defaults, random);
  const hooks = pack.hooks[genre] ?? pack.hooks.rap;
  const hook = pick(hooks, random).split('|').map((line) => fill(line, theme));
  const coupletPool = [...pack.couplets, ...(pack.genreCouplets[genre] ?? [])];
  const used = new Set<number>();
  const verse = () => {
    const lines: string[] = [];
    const target = VERSE_LINES[genre];
    while (lines.length < target) {
      const couplet = uniquePick(coupletPool, random, used);
      lines.push(...couplet.split('|').map((line) => fill(line, theme)));
    }
    return lines.slice(0, target);
  };
  const refrainLabel = genre === 'mpb' || genre === 'sertanejo' ? pack.labels.refrain : pack.labels.hook;
  const sections: LyricSection[] = [];
  let verseNumber = 0;
  for (const kind of STRUCTURES[genre]) {
    if (kind === 'hook') sections.push({ kind, label: refrainLabel, lines: hook });
    else if (kind === 'verse') {
      verseNumber++;
      sections.push({ kind, label: `${pack.labels.verse} ${verseNumber}`, lines: verse() });
    } else {
      const bridge = pick(pack.bridges, random).split('|').map((line) => fill(line, theme));
      sections.push({ kind, label: pack.labels.bridge, lines: bridge });
    }
  }
  const title = fill(pick(pack.titles, random), theme);
  const text = [
    `${title.toUpperCase()}`,
    `${GENRE_LABEL[genre]} · semente ${seed} · ${theme}`,
    '',
    ...sections.flatMap((section) => [`[${section.label}]`, ...section.lines, '']),
  ].join('\n').trimEnd();
  return {
    seed,
    title,
    genre,
    genreLabel: GENRE_LABEL[genre],
    theme,
    language: options.language,
    sections,
    text,
  };
}
