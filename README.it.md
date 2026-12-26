# Evolve

**Gioca nel browser: https://sixsleet.github.io/Evolve/** ([English](README.md))

**Scarica la versione per Windows: https://sixsleet.github.io/Evolve/pc/**

**Si gioca da soli, oppure con altri, fino a quattro giocatori sulla stessa mappa.** Non importa chi gioca dal browser e chi ha la versione per PC.

Un gioco di strategia sull'evoluzione della vita. Tutto comincia 4,2 miliardi di anni fa con un pugno di cellule in una sorgente idrotermale. Le guidi dall'alto: mandi gruppi alla conquista di nuove zone, scegli quali mutazioni si diffondono e cerchi di sopravvivere alle altre specie in cerca dello stesso cibo. Dopo qualche minuto, e qualche centinaio di milioni di anni, sei diventato qualcos'altro, e il mondo intorno a te è cambiato insieme a te.

Non controlli mai un singolo individuo. A evolversi non sono gli individui ma le specie, quindi è una specie che guidi. Tutte le mutazioni si trovano in un'unica mappa genetica, dalla prima cellula fino a uccelli, alberi e ragni. Quasi tutte sono piccole. Alcune decidono che cosa diventi e chiudono per sempre altre strade. Ognuna, a partire dalla primissima, influisce su ciò che la tua stirpe potrà diventare miliardi di anni dopo.

Il gioco funziona interamente sul tuo computer con WebGL 2: nessun server di gioco, nessun account, nessun tracciamento, nemmeno quando giochi con altri. I progressi restano sul tuo computer.

È disponibile in italiano e in inglese. Si avvia nella lingua del browser, che puoi cambiare nel menu principale o nelle impostazioni, anche a partita in corso.

## Come si gioca

- **Mandali in esplorazione.** Tieni premuto il tasto sinistro sui tuoi, trascina fino a un'altra zona e rilascia. Ne parte la metà, un quarto oppure tutti. Puoi fermare il tempo e dare ordini con calma
- **Ogni zona nutre solo un certo numero di individui.** Dove siete troppi si muore di fame, dove c'è posto vi moltiplicate. Ogni zona mette il corpo alla prova: è troppo calda, troppo luminosa, troppo profonda o troppo secca. Una mutazione può renderla abitabile
- **Le mutazioni arrivano di continuo**, e tanto più in fretta quanti più siete. Tre carte mostrano come potreste cambiare: che cosa migliora, che cosa peggiora, quali zone si sbloccano e quali strade si chiudono. Ne scegli una, e cambiate tutti
- **Separa una nuova specie.** Chi vive in una zona può seguire la propria strada, con un gene che lo distingue. Puoi guidare fino a tre specie insieme, ognuna con i propri geni e le proprie mutazioni. Un virus che ne stermina una risparmia le altre, e un ambiente insopportabile per una può essere ideale per la sorella
- **Altre due o tre specie** vivono nello stesso habitat e si evolvono come te. Si espandono, ti sottraggono zone e possono essere scacciate. In uno scontro di solito vince chi è più numeroso, e il doppio degli individui vale quattro volte tanto
- **I grandi predatori** seguono le folle. Allontanati finché non se ne vanno, oppure arrivate almeno in sette: insieme potete abbattere animali molto più grandi di voi
- **La Terra non aspetta.** Le sorgenti eruttano, arriva il ghiaccio, sale acqua senza ossigeno. Una linea del tempo in alto mostra che cosa sta per succedere e quando, così puoi andartene in tempo o tornare per primo
- **Abilità.** 43 geni ti permettono di fare qualcosa nel momento che preferisci: lanciare arpioni, appallottolarti, rilasciare veleno, scattare, vedere l'intera mappa
- **Il salto evolutivo.** Con i geni giusti, tieni una zona con 16 dei tuoi per un totale di 30 secondi. Poi passano milioni di anni, e prosegui sotto una nuova forma

Se la tua specie si estingue, i pochi che si erano allontanati in tempo proseguono, con tutti i loro geni e tre mutazioni in più.

## Giocare con altri

Da due a quattro giocatori sulla stessa mappa, ognuno con **la propria colonia, i propri geni, la propria mappa genetica e le proprie abilità**. Nessuno può usare quelle degli altri. In comune avete il territorio, il cibo, i predatori e i disastri.

1. Nel menu principale scegli «Gioca con altri», poi «Apri una stanza». Manda il link agli altri, oppure detta loro il codice.
2. Gli altri aprono il link, scrivono il proprio nome ed entrano.
3. Chi ha aperto la stanza sceglie quanti habitat giocare (uno, tre o tutti e sette), quante stirpi del computer ci vivono, quanto è bravo il computer e se deve guidare le colonie libere. Poi si comincia, tutti insieme.

Ognuno lavora al proprio salto evolutivo. Chi lo compie per primo ottiene **3 punti**, e da quel momento gli altri hanno 60 secondi: chi ce la fa in tempo ne ottiene **2**. Tutti gli altri proseguono grazie a dei parenti stretti, con **1 punto**, così nessuno resta indietro. Se dopo nove minuti nessuno ha compiuto il salto, l'habitat comincia a chiudersi comunque. Ogni volta che la tua colonia si estingue perdi un punto, ma qualche superstite torna sempre. A parità di punti vince chi ha più mutazioni.

- Il tempo scorre per tutti. Chiunque può fermarlo con la barra spaziatrice, ma solo chi ha aperto la stanza decide la velocità. Il menu, la mappa genetica e l'albero non lo fermano
- Clicca su un nome dell'elenco per vedere la zona più vicina di quel giocatore, se ne hai già trovata una
- Se qualcuno perde la connessione, al suo posto gioca il computer. Con il codice della stanza ritrova la propria colonia, anche dopo aver ricaricato la pagina. Una colonia guidata dal computer può passare anche a qualcuno di nuovo
- Se chi ha aperto la stanza se ne va, la partita finisce anche per gli altri, ma ognuno può portarla a termine contro il computer
- Ciò che scopri durante una partita conta per la tua collezione, e la tua partita da solo ti aspetta nel menu principale
- La versione per PC [salva anche le partite con altri](#partite-salvate). Quando riapre la stanza, ognuno ritrova la propria colonia, anche dal browser. La versione per browser, da parte sua, non ne salva

I computer dei giocatori si collegano direttamente, quindi non c'è nulla da ospitare e nulla da pagare. I server pubblici servono solo a trovarsi: alcuni relay della rete [Nostr](https://nostr.com) trasmettono pochi brevi messaggi, cifrati con il codice della stanza, e due server STUN (Google e Cloudflare) dicono a ogni computer il suo indirizzo. Come in una chiamata via internet, chi apre una stanza e chi ci entra vengono a conoscere l'uno l'indirizzo IP dell'altro. Alcune reti, soprattutto in aziende e scuole, non permettono collegamenti diretti: in quel caso il gioco lo dice.

## Il tuo albero della vita

Tutto ciò che si è separato dalla tua stirpe forma un ramo di un unico albero, dalla prima cellula in basso fino a oggi in alto. Quando compi un salto evolutivo, chi resta indietro non scompare: continua a vivere sotto forma di una specie reale. La specie sorella lasciata sulla barriera corallina oggi potrebbe essere uno squalo limone, e ci sono anche le rivali di cui non ti sei mai liberato. Le specie estinte finiscono nella roccia.

Premi T per aprire l'albero. La tua stirpe è disegnata come una molecola di DNA, con una coppia di basi per ogni gene scelto, nel colore della sua famiglia. Passa il mouse su una specie per scoprire che cosa ne è stato. Puoi tornare a guidare qualsiasi tua specie rimasta indietro, dal punto in cui l'avevi lasciata, e l'albero continuerà a crescere da lì.

## Come funziona l'evoluzione

Durante il gioco puoi osservare 17 fenomeni a cui i biologi hanno dato un nome: ognuno viene spiegato nel momento in cui si verifica. Occupa una zona vuota con al massimo quattro individui, e avrai visto l'**effetto fondatore**, il motivo per cui quasi tutti i criceti dorati domestici discendono da un'unica cucciolata trovata nel 1930. Metti tutti in salvo prima di un disastro, elimina un'altra specie, sopravvivi a un virus, abbattete insieme un predatore, risali da cinque a sessanta individui. La prima volta vale una mutazione. Il menu elenca i principi già osservati dalla tua stirpe e spiega come scoprire gli altri.

## Dove e quando

Non esiste un menu dei livelli. Quando la tua stirpe ha ciò che serve, gli anni scorrono e prosegui altrove, con un corpo nuovo.

| Luogo | Epoca | Puoi essere |
| --- | --- | --- |
| Sorgente idrotermale | da 4200 a 3500 milioni di anni fa | LUCA |
| Tappeto microbico | da 2450 a 1900 milioni di anni fa | Archeo di Asgard, cianobatterio |
| Tra i granelli di sabbia | da 1600 a 750 milioni di anni fa | Protista predatore, alga verde |
| Fondale dell'Ediacarano | da 635 a 550 milioni di anni fa | Primo animale |
| Piattaforma continentale del Cambriano | da 530 a 500 milioni di anni fa | Cordato primitivo, artropode primitivo |
| Barriera corallina del Devoniano | da 425 a 385 milioni di anni fa | Pesci con mascelle, scorpione di mare |
| Delta fluviale | da 410 a 365 milioni di anni fa | Pesce a pinne lobate, aracnide della riva |

La mappa di ogni luogo cambia a ogni nuova partita. Cinque delle sue 17 zone sono luoghi speciali, esistenti o noti dai fossili, 35 in tutto: una foresta di aghi di aragonite presso la sorgente, una scogliera di spugne a coppa, un tronco affondato carico di gigli di mare, un bosco di organismi alti otto metri. Ognuno ha la propria storia, un vantaggio che lo rende prezioso e due mutazioni per te la prima volta che lo occupi.

## Comandi

Il gioco è pensato per PC con mouse.

| | |
| --- | --- |
| Tieni premuto il tasto sinistro sui tuoi, trascina e rilascia | Manda lì una parte dei tuoi: in un'altra zona o in un punto qualsiasi della mappa |
| Maiusc o Ctrl mentre trascini | Partono tutti, oppure un quarto |
| Clic | Seleziona una zona o un gruppo; con Maiusc ne aggiungi un altro |
| Trascina sul terreno vuoto | Seleziona tutto ciò che è nel riquadro |
| Clic destro | Manda lì chi hai selezionato |
| Tasto destro premuto e movimento del mouse, oppure le frecce | Sposta la mappa |
| Rotellina | Avvicina o allontana |
| Tasto centrale premuto e movimento del mouse | Ruota la mappa |
| 1, 2, 3 | Prendi il gene di quella carta |
| Q, W, E, R | Usa un'abilità |
| Z, X, C | Manda un quarto, metà o tutti |
| A | Seleziona tutti |
| Tab, H | Passa alla tua zona successiva, torna a quella più grande |
| S | Chi vive nella zona selezionata diventa una specie a sé |
| Spazio, + e − | Ferma il tempo, più veloce, più lento. A tempo fermo puoi comunque dare ordini |
| G, T | Mappa genetica, albero della vita |
| O, Esc | Impostazioni, menu |
| F5 | Salva questo momento (versione per PC) |

La mappa si sposta solo quando lo decidi tu. Un clic sulla minimappa, su un avviso o su "Mostra" ti porta sul posto.

## Che cosa succede durante il gioco

Ci sono 29 tipi di eventi, ognuno con un preavviso, un luogo e una causa reale. Per esempio:

- **Una sorgente sta per eruttare.** Chi si trova lì finirà bollito. Subito dopo sarà la zona più ricca dei dintorni
- **L'ossigeno aumenta** sopra il tappeto microbico e avvelena chi non lo tollera. Le conche buie restano sicure
- **Si diffonde un virus.** Colpisce la specie più comune, dove vive più ammassata. Oggi i virus uccidono [ogni giorno circa un quinto di tutti i microbi marini](https://www.doi.org/10.1038/NRMICRO1750). Nel gioco circa un individuo su sei nasce immune: [la resistenza esiste già prima dell'arrivo del virus](https://pmc.ncbi.nlm.nih.gov/articles/PMC1209226), non è il virus a crearla
- **I parassiti** compaiono insieme agli animali: li conosciamo dai [brachiopodi del Cambriano](https://pmc.ncbi.nlm.nih.gov/articles/PMC7266813) e dai [pesci corazzati del Devoniano](https://fr.copernicus.org/articles/4/101/2001/)
- **Cade la cenere** sui primi animali, come a Mistaken Point, a Terranova. Dopo, il tappeto ricresce più folto
- **Sale acqua senza ossigeno** sulla barriera. Vai più in alto, oppure respira aria
- **Siccità, piene e piogge** nel delta: le pozze si restringono, e le branchie lì non servono a nulla

Inoltre si aggirano nove tipi di predatori, da un ciliato ad Anomalocaris, Dunkleosteus e al gigantesco pesce Hyneria.

## La mappa genetica

Tutta l'evoluzione è racchiusa in un'unica mappa: 1024 punti collegati da filamenti di DNA. Parti dal centro, come prima cellula, e cresci verso l'esterno a partire da ciò che hai.

| | Punti | A che cosa servono |
| --- | --- | --- |
| **Lettere** | 695 | Una sola lettera di DNA modificata: qualche punto percentuale in più di velocità, vista, crescita o forza. Sei lettere formano un anello, e valgono il doppio quando le hai tutte |
| **Geni** | 256 | Una nuova parte del corpo o una nuova capacità, ognuna con il suo prezzo |
| **Geni con un anello di DNA attorno** | 36 | I più importanti. Decidono la tua classe, e quindi che cosa diventi. Le altre due classi si chiudono per sempre |
| **Piani corporei** | 12 | Ciò che puoi essere, dalla prima cellula al primo animale a quattro zampe |
| **Gruppi viventi** | 25 | Dove può arrivare una stirpe, dai microbi delle sorgenti calde a rettili, uccelli e mammiferi |

Ogni mutazione ti porta in un punto adiacente a quelli che hai già. Le tre carte accanto alla mappa di gioco sono una scorciatoia, mentre G apre l'intera mappa genetica. Lì puoi fare prove e tornare sui tuoi passi: il corpo nell'angolo mostra subito quale aspetto avresti, e "Trasmetti i geni" rende la scelta effettiva per tutti i tuoi.

| | |
| --- | --- |
| Trascina, rotellina | Spostati, avvicinati |
| Passa il mouse su un punto | Che cosa fa, che cosa costa, quanto è lontano e come arrivarci |
| Clicca su un punto luminoso | Lo prendi. Con un altro clic lo restituisci |
| Clicca su un punto più lontano | Prendi l'intero percorso, se hai abbastanza mutazioni |
| Imposta come obiettivo | Qualsiasi gene, piano corporeo o gruppo vivente, per quanto lontano. Il percorso resta illuminato, e il prossimo gene utile è sempre sulla tua prima carta |
| La ricerca, o una famiglia nell'elenco | Mostra dove si trova qualcosa |
| Frecce, Invio, Backspace | Spostati da un punto all'altro, prendine uno, restituisci l'ultimo |
| Home, Fine, + e − | La tua posizione, l'intera mappa, avvicina e allontana |

### Che cosa cambia un gene più avanti

Ogni punto appartiene a una di nove famiglie di geni: sensi, movimento, rivestimento, energia, difesa, cooperazione, armi, risparmio e genoma. I punti di forza della tua stirpe, rispetto alle altre arrivate per la stessa strada, decidono in ogni corpo successivo:

- **con quali geni nasci**: due, ereditati dalle tue due famiglie più forti. 41 di questi non si possono ottenere in nessun altro modo
- **quale classe è facilitata**: se la scegli, il passo successivo è gratuito
- **quale classe è fuori portata** (mai l'unica strada rimasta)
- **quale specie diventi**: 147 specie reali, da un microbo termofilo al barbagianni. Quelle che hai trovato restano in un elenco nel menu principale

I geni più antichi contano più di quelli recenti. Quando scegli una mutazione, il pannello indica subito che cosa cambierà più avanti: sostituire un solo gene della prima cellula cambia almeno una classe successiva in oltre l'80% delle stirpi, e la specie finale in più della metà dei casi.

## Classi

Da ogni piano corporeo partono tre strade. Un solo gene importante decide quale prendi, e chiude per sempre le altre due. I 25 gruppi viventi alla fine esistono ancora oggi, oppure sono esistiti a lungo.

| Sei | Classe 1 | Classe 2 | Classe 3 |
| --- | --- | --- | --- |
| LUCA | **Archeo**: archei di Asgard (prosegue come archeo di Asgard) | **Fotosintetico**: cianobatteri (prosegue come cianobatterio) | **Termofilo**: microbi delle sorgenti calde |
| Archeo di Asgard | **Fagocita**: cellule con nucleo (prosegue come protista predatore) | **Dormiente**: archei dei fondali profondi | **Aerobio**: archei dei laghi salati |
| Cianobatterio | **Simbionte**: cloroplasti (prosegue come alga verde) | **Picoplancton**: le più piccole cellule che vivono di luce | **Costruttore di biofilm**: stromatoliti |
| Protista predatore | **Organismo coloniale**: animali (prosegue come primo animale) | **Ciliato**: il paramecio e i suoi parenti | **Ladro di luce**: diatomee e kelp |
| Alga verde | **Pianta pioniera**: piante terrestri | **Colonia sferica**: Volvox | **Alleato dei funghi**: licheni |
| Primo animale | **Nuotatore**: vertebrati (prosegue come cordato primitivo) | **Camminatore**: artropodi (prosegue come artropode primitivo) | **Cnidario**: meduse e coralli |
| Cordato primitivo | **Predatore con mascelle**: pesci con mascelle (prosegue come pesci con mascelle) | **Filtratore**: ascidie | **Ciclostomo**: lamprede e missine |
| Artropode primitivo | **Chelicerato**: scorpioni di mare (prosegue come scorpione di mare) | **Mandibolato**: granchi, gamberi e insetti | **Corazzato**: trilobiti |
| Pesci con mascelle | **Pesce con i polmoni**: i primi animali a quattro zampe (prosegue come pesce a pinne lobate) | **Squalo**: squali e razze | **Pesce a pinne raggiate**: quasi tutti i pesci esistenti |
| Scorpione di mare | **Esploratore della riva**: aracnidi (prosegue come aracnide della riva) | **Predatore gigante**: i più grandi artropodi mai esistiti | **Setacciatore**: Hibbertopterus |
| Pesce a pinne lobate | **Amniote**: rettili, uccelli e mammiferi | **Anfibio**: rane, tritoni e salamandre | **Abitante del fiume**: dipnoi |
| Aracnide della riva | **Tessitore**: ragni | **Coda velenosa**: scorpioni | **Zampe lunghe**: opilioni |

Una classe senza "prosegue come" conclude la partita e racconta che cosa è diventata quella stirpe. Da lì puoi tornare a qualsiasi bivio precedente e prendere un'altra strada.

## Impostazioni

Il gioco non decide al posto tuo. Parte in qualità alta, con la piena risoluzione dello schermo, e non cambia nulla da solo. Apri le Impostazioni dal menu principale, dal menu di pausa o con O:

- Basso, medio, alto o ultra, oppure ogni voce separatamente: risoluzione (dal 50 al 150%), antialiasing, ombre, raggi di luce, dettaglio delle cellule e del terreno, limite di fotogrammi al secondo, profondità di campo, nitidezza, grana, luminosità
- Comportamento delle altre specie: tranquille, normali o agguerrite
- Lingua, dimensioni di testi e pulsanti, volume, velocità di scorrimento della mappa

Se il gioco va a rilento, abbassa prima la risoluzione e poi le ombre. Se il menu principale segnala che il browser non usa la scheda grafica, attiva l'accelerazione hardware nelle impostazioni del browser.

Gli schermi ultrawide (21:9 e 32:9) mostrano una porzione più ampia del mondo. Testi e pulsanti restano al centro, oppure ai bordi se preferisci.

## La versione per PC

Un programma per Windows 10 e 11 (64 bit), separato dalla versione per browser: ha impostazioni, salvataggi e aggiornamenti propri. Le modifiche a una versione non toccano l'altra.

- Scansioni del terreno in 4K, invece che in 2K
- Un livello ultra più alto: antialiasing a 8 campioni e immagine al 150% dello schermo
- Se il PC ha due schede grafiche, viene richiesta la più potente
- [Partite salvate](#partite-salvate), quante ne vuoi, comprese quelle con altri giocatori
- Vero schermo intero (F11), in cui Esc apre comunque il menu
- Una volta installato, funziona senza connessione, tranne che per giocare con altri. Se la connessione c'è, all'avvio cerca una versione più recente del gioco e la usa a partire dall'avvio successivo

Si scarica da https://sixsleet.github.io/Evolve/pc/. Il programma non è firmato, perché un certificato costa centinaia di euro all'anno, quindi la prima volta Windows mostra un avviso: scegli «Ulteriori informazioni» e poi «Esegui comunque». Se più avanti chiede se Evolve può usare la rete, serve per giocare con altri.

### Partite salvate

La versione per PC salva da sola, ogni pochi secondi e quando esci. «Nuova partita» mette quella che avevi tra le partite salvate, quindi non si perde più nulla. «Salva» nel menu, oppure F5, conserva il momento in cui ti trovi. Restano le ultime 20 partite salvate dal gioco, mentre le tue restano finché non le elimini. Se il programma si blocca o va via la corrente, perdi al massimo gli ultimi dieci secondi.

«Partite salvate», nel menu principale e in quello di gioco, le elenca tutte: puoi riprenderne una, salvarla in un file o eliminarla.

Anche le partite con altri vengono salvate, ogni volta che le lasci, chiudi il programma o premi «Salva»:

- **Si riprende un altro giorno.** Scegli «Riprendi» nell'elenco e la stanza si riapre. Se l'avevi aperta tu, codice e link sono quelli di prima. Il tempo resta fermo finché non dai il via
- **Ognuno ritrova la propria colonia**, con i suoi geni, le sue abilità e i suoi punti. Si entra con il link, oppure con «Torna alla partita» sotto «Gioca con altri». Funziona anche dal browser
- **Manca qualcuno?** Al suo posto gioca il computer, e chi manca può rientrare più tardi, anche a partita in corso. Una colonia libera può passare a qualcuno di nuovo
- **Manca chi aveva aperto la stanza?** Anche tutti gli altri che usano la versione per PC hanno la partita, e possono aprire la stanza al suo posto. In questo caso il codice è nuovo
- **Non c'è nessuno?** Puoi portarla a termine contro il computer, anche senza connessione

Per portare una partita dal browser alla versione per PC, o su un altro computer, scegli «Salva in un file» nelle impostazioni della versione per browser, poi «Carica da un file» sotto «Partite salvate» nella versione per PC. Funziona anche al contrario. Le partite con altri si caricano solo nella versione per PC.

## Sviluppo e riconoscimenti

I comandi per lo sviluppo, le istruzioni per la pubblicazione e i riconoscimenti si trovano nel [README inglese](README.md#play-it-locally).
