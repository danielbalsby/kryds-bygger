// Startordbank. Format: SVAR|ledetråd   ·   "## kategori" starter en ny kategori.
// "!" foran en ledetråd = svær variant (bruges altid på Svær, aldrig på Let). Eks.: OK|Fint nok|!Måske fra "oll korrect" (1839)
// Ret frit i filen – eller tilføj dine egne ord inde i appen (de gemmes separat).
// Svar må gerne have mellemrum/accenter: "Sally Rooney" bliver til SALLYROONEY i gitteret.
window.ORDBANK_TEKST = `
## fyld
BO|Have adresse|___ sammen (flytte ind)|___ Bendixen|!Døds- eller fælles-
AN|Lægge ___ på (flirte)|Det går ___ (det er okay)|!Slå ___ (blive et hit)
AD|___ hoc|Gå ___ omveje|!___ notam (til efterretning)
RUG|Kornsort|!Kornet i Danmarks nationalbrød
NØGLE|Låseåbner eller løsning|!Facit-___
KILDE|Udspring eller ophav|!Journalistens beskyttede person
SKYGGE|Mørkt omrids|!Peter Pan mistede sin
AVIND|Misundelse
BRAM|Pral, stads
DYSTER|Mørk og trist
FØJE|Give efter (___ sig)
KÅR|Livsvilkår|!Leve under trange ___
LØDIG|Ægte, af høj kvalitet
MÆSK|Ølbryggerens grød af malt
NID|Hån|!___vise (hånvers)
UDSYN|Udsigt
VÆDE|Fugtighed
YNDE|Gratie
AF|___ og til|Fra, ud fra|___ sted!|!"___ med hovedet!" (Alice)
AT|"___ være eller ikke ___ være"|Infinitivmærke|Lyst til ___ danse|!Hamlet: "___ være eller ikke ___ være"
BI|Honningmager|!Arbejder i en dronnings stat?
DA|___ jeg var ung|Dengang|!___ Vinci-koden
DE|___ andre|!___ tre musketerer|___ små timer
DU|___ og jeg|Dig|!___ skal ikke tro, at du er noget
EN|___ for alle|___ gang til|!Alle for ___, ___ for alle|___ gang til
ET|___, to, tre|Kendeord, intetkøn|!Spielbergs rumvæsen
FY|___ for den!|Føj!|!"___ skamme dig!"
HA|Kort latter|!Hektar, kort
HO|Julemands-grin
HØ|Høstak-fyld|Tørret græs
IS|ikon:ice-cream|Frossen dessert|Kold som ___|!Bryde ___en
JA|Hun sagde ___!|Bekræftelse|"___, vi elsker ..."|Svar til frieriet?|!Norsk nationalsang: "___, vi elsker ..."
JO|___ mere, ___ bedre|!"___ mere vi er sammen"
KO|ikon:cow|Havremælkens rival|!Hellig ___
LA|Los Angeles, kort|!So, ___, ti
LE|Smile bredt|Grine|___ ad nogen|Dødens våben
NU|Her og ___|I dette øjeblik|!___ eller aldrig|Lige ___|Fra ___ af
NÅ|___, men så …|Nåh?
OG|Romeo ___ Julie|Bindeord|Tom ___ Jerry
OK|Fint nok|!Måske fra "oll korrect" (1839)
OM|___ lidt|Angående|Yoga-mantra|!___ forladelse
OP|Glow-___|Modsat ned|!___ på hesten
OS|Kun ___ to|Vi, objekt|!Røg fra panden
PÅ|Lyset er ___|Tændt
RE|Do, ___, mi|Tone i skalaen|!Præfiks for "igen"
SE|Kigge|!Vente og ___
SÅ|Og ___?|Derefter|At plante frø
TA|___ den!|Tage, talesprog|!___ en for holdet
TE|Earl Grey f.eks.|!Boston-___selskabet (1773)|Kamille-___|!Japansk ceremoni-drik
TI|Top ___|Fingre i alt|!"___ små cyklister"
TO|Tango kræver ___|Et par|!Det kræver ___ til tango|Én, ___, tre|!Halvdelen af en kvartet
TV|Fjernsyn|!___-avisen
UD|___ og danse|Ikke ind|!Kom ___ af skabet
UR|Tidsmåler|!Tik-tak-ting|Rolex f.eks.
VI|___ to|Os|!Romertallet 6
YO|Hiphop-hilsen|!"___, Adrian!"
ØL|ikon:beer-mug-empty|Bajer|Fredagsbar-drik|!Mikkeller-produkt
ÅL|Røget ___|Glat fisk|Slangeformet fisk|!Røget ___ på rugbrød
ÅR|Ni ___ sammen!|365 dage|!Ni ___ sammen
ÅS|Bakkedrag|Isens bakke
ÆG|Påskens symbol|!Columbus' ___
ØM|___ i musklerne|Kærlig, blid
EG|!Ask, bøg og ___|Hårdt træ|Træ med agern|!Ent-agtigt træ?
ED|Svor en ___|Højtideligt løfte|!___, Edd n Eddy
EL|ikon:bolt|Strøm|___-cykel|___-løbehjul|!Teslas brændstof
ID|___-kort|Identitet, kort|!Freuds "det"
IN|___ og out|På mode|!___ the Mood for Love (Wong Kar-wai)
IT|___-afdelingen|Computerfag|!Stephen Kings klovne-roman
DJ|ikon:headphones|Pladevender|!Tiësto f.eks.
PR|___-stunt|Reklame, kort|!Spindoktorens felt, kort
AI|ChatGPT f.eks.|Kunstig intelligens
EU|Bruxelles-union|!Flag med 12 stjerner|___-borger|___-Parlamentet
FN|!New York-org.|Verdensorganisation
UK|!Brexit-land|Storbritannien, kort
NY|Big Apple, kort|Ikke gammel|!Splinter-___
FE|Tinkerbell f.eks.|!Askepots gode ___|Sukkerblomme-___
LY|I ___ for regnen|Skjul for vind|!Søge ___
SY|Bruge nål og tråd|!___ puder under armene på
TÅ|Stor-___|Fod-del
BH|Bralette f.eks.|Undertøj, kort|!Brændt i 60'ernes myter
AU|Av!|Smerte-udbrud
UH|___, uhyggeligt!|Gyse-lyd
ØH|Tøve-lyd
ØV|___ bøv|Ærgerligt!
HM|Tænke-lyd
XO|Gossip Girl-hilsen|Kys og knus
NI|Antal år sammen|Tal efter otte|Kattens antal liv|!Perron ___ og trekvart|Harry Potters perron: ___ ¾
ABE|Primat|King Kong f.eks.|!Efter-___ (efterligne)
AND|Rap-fugl|!Anders ___
ARK|Noahs båd|Et ___ papir
ARM|Har en albue
ART|Truet ___|Slags, type
BAD|ikon:bath|Brusebad
BAG|___ scenen|Bagved
BAL|Bridgerton-fest|Fest med dans
BAR|ikon:martini-glass|Drinkssted|!Coyote Ugly f.eks.
BEN|Lange ___|Har man to af|!___ & Jerry's
BIL|ikon:car|Firhjulet|!Lynet McQueen f.eks.
BOG|Læsestof|!Harry Potter f.eks.
BOR|Hvor ___ du?|Værktøj til huller
BRO|ikon:bridge|Krydser vand|!Golden Gate f.eks.
BUE|Pil og ___
BUS|ikon:bus|Offentlig transport
BÅD|ikon:sailboat|Sejler
BÆK|Rislende vand|Lille å
BÆR|Hindbær f.eks.
BØF|Stykke oksekød
DAG|Good ___|24 timer
DAM|Ande-___|Lille sø
DEJ|Bliver til brød|Surdejens start
DEN|___ er ikke frisk!|Hin
DET|___ er nu ___|Intetkønsord
DIG|Jeg elsker ___|Du, objekt
DIN|Min og ___|Tilhører dig
DOM|!Kirke i Köln|Rettens afgørelse
DUE|ikon:dove|Byfugl|!Fredssymbol med en kvist|Fredssymbol
DUG|Morgenvæde|Bordets klæde
DYR|ikon:paw|Kostbar
DØR|Indgang
ELG|Skovens konge|!Skovens konge (i Sverige)|Nordisk hjortedyr
EMU|!Strudsens fætter|Australsk fugl
ENG|Blomster-___|Græsmark
FAD|Øl fra ___|Serveringsskål
FAG|Yndlings-___|Skolefag
FAR|Mors partner|Paps|!"Nej, jeg er din ___" (Star Wars)
FED|Mega god (slang)|Ikke mager
FIK|___ du den?|Modtog
FIN|___ på den|Elegant|!___ i kanten
FLY|ikon:plane|Luftfartøj
FOD|Har tæer
FRI|Fredag = ___dag|Uafhængig
FRØ|ikon:seedling|Plantens start
FUP|___ og fakta|Snyd
FYR|Pæn ___|Ung mand
FÅR|Uldent dyr
GAB|Stor mund|Gabestok-del
GAS|!Giv den ___!|Luftart
GED|Mæh-dyr
GEL|Hår-___|Hårprodukt
GIN|___ & tonic|Enebær-sprut
GIF|Reaktions-___|Animeret billede
GOD|___ morgen|Ikke dårlig
GUD|!Oh my ___|Skaberen
GUL|Citronfarve
GÅS|Mortensaften-fugl
HAN|___ og hun|Ham der|!___ Solo
HAT|ikon:hat-cowboy|Hovedbeklædning|!Fordelings___en (Harry Potter)
HAV|ikon:water|Stort vand|!Middel___
HEJ|Goddag
HEN|___ ad vejen|Derhen
HUD|Skincare-mål|Kroppens yderste
HUN|___ er sød|Hende
HUS|ikon:house|Bolig|!Mus i eget ___
HYL|Ulve-___|Skrig
HØJ|___ hæl|Lang
HÅB|Tro, ___ og kærlighed|Forventning
HÅN|Spot og ___|Spot
HÅR|Bad ___ day|Vokser på hovedet
ILD|ikon:fire|Flammer|!Prometheus' gave
IND|Ud og ___|Ikke ud
IDE|ikon:lightbulb|Indfald|!Inception-plantning
JEG|___ elsker dig|Mig selv
JER|Hvad med ___?|I, objekt
KAT|ikon:cat|Mjav-dyr|Garfield f.eks.|Doja ___|!Schrödingers dyr
KOK|Yes, chef!-person|Køkkenchef
KOP|ikon:mug-hot|Til kaffen
KUL|!Sort som ___|Grillbrændsel
KYS|Smask|!Vækker Tornerose
KØB|Impuls-___|Handel
KØD|Vegetaren undgår det|Til bøffen
KØL|___-skab|Bådens bund
LAK|Neglefarve
LAM|Påskesteg|Ungt får
LED|___-pære|Lysdiode, kort
LEG|Gemme-___|For sjov
LER|Keramik-råvare|Pottemagerens råvare
LIM|Glue på dansk|Klæbestof
LUS|Skole-plage|Hovedbund-gæst
LYD|ikon:volume-high|Kan høres
LYS|Ikke mørk
LÆG|Hård ___|Bag skinnebenet
LØB|ikon:person-running|Motion
LØG|Får dig til at græde|!Har lag ligesom en trold (Shrek)
LÅG|Gryde-___|Dækker gryden
LÅN|Bibliotekets ydelse|Bankens tilbud
LÅS|ikon:lock|Spærrer døren|Sikring af en dør|!Kærligheds___ på en bro
MAD|ikon:utensils|Føde
MEL|Bagerens pulver|Til bagning
MIG|Dig og ___|Jeg, objekt
MIN|___ skat|Tilhører mig
MOR|Mama|Mutter
MOS|Kartoffel-___|Grønt tæppe i skoven|Grønt bunddække|!Æble___
MUS|Pip-dyr|!Mickey f.eks.
MÆT|Proppet efter brunch|Ikke sulten
MØL|Uldtrøjens fjende|Tøjspiser
MÅL|ikon:futbol|Scoret i fodbold
NAT|ikon:moon|Mørk tid|!Tusind og én ___
NED|Op og ___|Modsat op
NET|Fiske-___|Internet, kort|!Fanger fisk – og fodbolde
NOK|Norske kroner, kort|Tilstrækkeligt
NUL|Intet|Tomt tal|!Indiske matematikeres opfindelse
NØD|Hasselfrugt
ORD|!Etymologiens råstof|Krydsets byggesten
ORM|ikon:worm|Kryb i jorden
OST|ikon:cheese|Gouda f.eks.|Mejeriprodukt|!Brie eller Comté
PAR|!Power-___|To sammen
PEN|ikon:pen|Skriveredskab
PIL|Peger på svaret|Skud fra en bue
POP|!K-___|Musikgenre
RAP|ikon:microphone|!Kendrick-genre
REB|Spring-___|Tov|!Bokseringens grænse
REN|Clean|Ikke beskidt
RIS|Sushi-korn|!___ og ros|Basmati f.eks.
ROS|!___ og ris|Kompliment
RUM|Ydre ___|Værelse
RYG|Ondt i ___gen|Bagside
RØD|Kærlighedens farve
RØG|Kommer af ild
RÅB|Kalden|Høj lyd
SAG|True crime-___|Anliggende
SAL|1. ___|Etage
SAV|Træ-skærer
SEJ|Cool
SIN|Hans egen|!___ egen herre
SKO|Fodtøj|Carrie Bradshaws besættelse|!Askepot tabte en
SKY|ikon:cloud|Regnbringer
SOL|ikon:sun|Dagens lys|!___kongen (Ludvig XIV)
SOV|Var i drømmeland
SUR|Gnaven
SYN|Se-sans|Udsyn
SÆL|Havdyr
SØD|Cute på dansk|Sukkersmag
SØN|!Prins Christian, fx|Afkom
SÅR|Skramme
TAG|___ den med ro|Over huset
TAK|ikon:hands-praying|Pænt ord
TAL|Ciffer
TID|ikon:hourglass|Ur-mål|!___ er penge
TIL|Fra og ___|Hen imod
TOG|ikon:train|Kører på skinner|!Hogwarts-ekspressen f.eks.
TOP|Crop ___|Øverst
TRE|Antal i en trio|!De ___ musketerer
TUR|Søndags-___|Udflugt
TYK|___ som en mursten|Ikke tynd
TYV|Toke er nok en|Røver|!Arsène Lupin, f.eks.
TØJ|ikon:shirt|Klæder
TÅR|Lille ___ kaffe|Slurk
UGE|Syv dage
ULV|!Team Jacob-dyr|Rovdyr
UNG|Forever ___
URT|ikon:leaf|Basilikum f.eks.
VEJ|Gade|Rute
VED|___ du hvad?|Kender til
VIN|ikon:wine-glass|Rød eller hvid
VIS|Klog|___ mig!
VÅD|Efter havnebadet|Gennemblødt
VÆG|Fjerde ___|Mur
ØJE|ikon:eye|Ser med|!___ for ___
ØRE|ikon:ear-listen|Hører med|!Van Goghs tab
ØRN|Rovfugl|!Fugl i USA's rigsvåben
ØSE|___ ned med regn|Hælde
ÅRE|Ror|Blod-___
ÆRE|Hæder
ØST|___erbro|Verdenshjørne
SYD|___havnen|Syden, kort
FEM|Halvdelen af ti
SYV|Antal dværge|Ugens dage
SÆT|Del af tennis
RAR|Venlig, flink
SNE|ikon:snowflake|Hvid vinter|___dronningen (H.C. Andersen)|Hvid jul kræver ___|!Olaf er lavet af ___
BLÅ|Himmelfarve
VEN|Bestie|Kammerat
ODE|Keats: ___ to a Nightingale|Hyldestdigt|!Keats: "___ to a Nightingale"
ALLE|___ for én|Hver og en
ARIE|Opera-solo
ASKE|___onsdag|Rest efter ild
BADE|Havne-___|Svømme
BAGE|Den store ___dyst|Lave kage
BANE|Padel-___|Spor
BARN|Nepo-___|Lille menneske
BLAD|POP KRYDS er et ___|Avis eller løv
BLOD|Twilight-drik|Rødt i årerne
BORD|Café-___|Møbel|!Det runde ___ (kong Arthur)
BRED|Ikke smal
BREV|ikon:envelope|Post
BROR|Søskende
BRUD|Hun siger ja
BRUS|Sodavand
BRØD|Bageri-vare
BYEN|I ___ i aften
DANS|Til musik|!Vild med ___
DATE|Hinge-møde|Stævnemøde
DATO|Kalenderdag
DIGT|Sapphos genre|Lyrik
DOSE|Portion
DRØM|Nattens film|Nattens forestilling|!Jeg har en ___ (MLK)
DUFT|Behagelig lugt
EDEN|Paradishave
EGEN|Tilhørende selv
ENDE|Slutning|Slut
ENIG|Samme mening
EVIG|___ ung|Altid
FEST|ikon:champagne-glasses|Party|!Vinterbergs "___en"
FILM|ikon:film|Biograf-hit|Barbie f.eks.
FISK|ikon:fish|Svømmer|!Nemo f.eks.
FLAG|ikon:flag|Dannebrog f.eks.
GADE|Elme-___|Vej i by
GLAS|ikon:glass-water|Drikkebeholder
GRIN|Latter
GÆST|Besøgende
HAVE|Grøn plet
HEST|ikon:horse|Hingst|!Pippis Lille Onkel f.eks.
HJEM|Home sweet ___|Home
HUND|ikon:dog|Vov-dyr|!Lassie f.eks.
IDOL|Forbillede
IGEN|Og ___!|En gang til
KAGE|ikon:cake-candles|Fødselsdagsbag|!"Lad dem spise ___" (påstået)
KANT|Rand
KAOS|Rod
KILO|1000 gram
KIND|Kys på ___en|Den rødmer
KLAR|Parat
KLOG|Intelligent
KNUS|Kram
KORT|Ikke lang
KRAM|Knus
LAND|Nation
LIGE|Ikke skæv
LIVE|Direkte
LUNE|Humør
LYST|Begær
LØVE|Savannens konge|!Simba f.eks.
MAGI|ikon:wand-magic-sparkles|Trylleri
MAVE|Sommerfugle i ___n
MENU|Spisekort
MILD|Blid
MODE|Fashion
MOST|Æble-___
MUND|Har læber
NAVN|Hvad hedder du?
NODE|ikon:music|Musiktegn
OASE|Grønt i ørkenen
OLIE|Oliven-___
OVAL|Ægformet
PIGE|Tøs
POET|Digter
PRIS|Hvad koster det?
REGN|ikon:cloud-rain|Dansk sommer
RING|ikon:ring|Forlovelses-smykke|!Frodos byrde
RIGE|Velhavende
ROSE|Blomst med torne|!Titanic-heltinde
SALT|Havets smag
SAND|Strandkorn
SANG|Melodi med ord|Melodi Grand Prix-bidrag
SENG|Sove-møbel
SKAM|Flovhed
SKAT|Hej ___!|Kælenavn
SKIB|ikon:ship|Stor båd|!Titanic f.eks.
SPIL|Leg
STED|Lokation
STOL|ikon:chair|Siddemøbel
STOR|Kæmpe
SUND|Rask
SVAR|Facit
TALE|Snakke
TANK|Benzin-___
TEMA|Emne
TING|Genstand
TRIO|Tre sammen
TRÆT|Søvnig
TUBE|Tandpasta-___
UGLE|Natfugl
VAND|ikon:droplet|H2O
VASE|Til buketten
VARM|Ikke kold
VEST|Ærmeløs trøje|Wild ___
VILD|Utæmmet
VIND|Blæst
ØKSE|Hugge-redskab
ÆBLE|ikon:apple-whole|Eden-frugt|!Newtons inspiration
ÆSEL|Gråt lastdyr
ÅBEN|Ikke lukket
ELEV|Skolebarn
EVNE|Talent
NØRD|Entusiast
NEON|Lysrør-gas
NERO|Romersk kejser
ALENE|Uden selskab
ANDRE|Ikke os
ISTE|Kold te
REST|Det der er tilbage
TERN|Kvadrat-mønster
TRIN|Skridt
RIST|Grillflade
LIST|Snedighed
SNIT|Skæring
STIL|Style
INTET|Ingenting
ANTI|Imod
RATE|Afdrag
LINE|Reb til balance
ELITE|De bedste
TEST|Prøve
NÆSE|Lugteorgan
LÆSER|Bogorm
SNAR|Hurtig
NORD|___havn|Kompassets top
TINE|Optø
SNOR|Tråd
NETOP|Præcis
ATTEN|Myndig alder
SEKS|Halvt dusin
OTTE|Blækspruttens arme|8
FIRE|Kvartet-antal|4
SENE|Holder muskler fast|!Akilles-___
ENER|Nummer 1
RENE|Ikke beskidte
ARENA|Koncertsted
RADIO|P3 f.eks.
OPERA|Sunget drama
TENOR|Høj mandestemme
SALON|Litterær forsamling
SERIE|Netflix-___
ROMAN|Lang fortælling
SIDE|Bogside
TEKST|Ord på side
LÆSE|Bladre i bog
REOL|Til bøgerne
EPOS|Heltedigt
SAGA|Islandsk fortælling|Fortælling|!Njáls ___
MYTE|Gammel legende
HELT|Hero
TROLD|Nordisk væsen
NISSE|Julevæsen
DRAGE|Ildspruttende
SVÆRD|Klinge
KRONE|Kongens hovedpynt|Hovedpryd eller valuta|!Hovedpryd og mønt
TRONE|Kongestol
SLOT|Kongebolig
BORG|Middelalderfæstning
HEKS|Kvinde med kost
TAPAS|Spanske smårretter
PASTA|Spaghetti f.eks.
PIZZA|Napolitansk ret
SUSHI|Japansk ret
RAMEN|Nudelsuppe
TACO|Mexicansk ret
SALAT|Grønt tilbehør
ROSIN|Tørret drue
TOAST|Ristet brød
SKÅL|Cheers!
DRINK|Cocktail
NEGRONI|Rød cocktail
APEROL|Orange spritz
SPRITZ|Aperol-___
TRIP|Rejse
RETRO|Gammeldags-cool
INDIE|Alternativ musik
REMIX|Ny version
ALBUM|Plade
SINGLE|Udgivet sang
TREND|Mode-bølge
ESSAY|Kort afhandling
NOVELLE|Kort fortælling
STRAND|Badested
ELSKER|Holder af
TASKE|Håndtaske
BUKSER|Jeans f.eks.
SERENA|Williams, tennis
ASTRO|Stjerne-, forled
SOLO|Alene på scenen
ENSOM|Alene og trist
IRONI|Sige det modsatte|Underforstået modsætning|!Sokratisk ___
SATIRE|Spottende kunst
OPRØR|Revolte
ARTIST|Kunstner
STAR|Stjerne, eng.
TONE|Klang
ROLLE|Part i et stykke
SCENE|Teater-gulv
RIM|Lyder ens
STROFE|Vers i et digt

ANDEN|Nummer to
ASTER|Høstblomst
ATLAS|Kortbog|Kortbog eller bjergkæde|!Titan, der bærer himlen
ALTAN|Lille balkon
ANKEL|Mellem fod og læg
ANKER|ikon:anchor
ARTIG|Velopdragen
AVIS
BAGER|Morgenbrødets mester
BALLADE|Uro
BANAN|Abens yndlingsfrugt
BÆNK|Parkmøbel
BETON|Brutalismens materiale
BILLET|Adgangsbevis
BLOMST|Tulipan f.eks.
BLUSE|Overdel
BOLLE|Bagerens runde
BONDE|Landmand
BRISE|Mild vind
BRILLER|ikon:glasses
BRUNCH|Weekendens hellige måltid
BUKET|Blomster-bundt
DAME|Kvinde
DANSER|Ballerina f.eks.
DRAMA|Teaterstykke
DRONNING|Kongens kone
DUET|Sang for to
EKSTRA|Lidt mere
ELEFANT|Dumbo f.eks.
ENGEL|Vinge-væsen
ESSENS|Kerne
ETAGE|Sal
FABEL|Dyrefortælling
FAMILIE|Ens nærmeste
FIGUR|Krop, form
FINALE|Sidste afsnit
FLAMME|Gammel ___ (eks)
FLASKE|ikon:wine-bottle
FLIRT|Lege med blikke
FLØDE|Piskes til skum
FORÅR|Kirsebærblomst-tid
FRISØR|Klipper hår
FROST|Vinterkulde
FRUGT|Æble f.eks.
GALLERI|Kunstrum
GITAR|ikon:guitar
GLIMT|Kort blik
GRILL|Sommerens ildsted
GRØD|Havre-___
GULV|Under fødderne
HAVN|Ved kajen
HELTINDE|Romanens kvinde i front
HILSEN|Med venlig ___
HIMMEL|Over skyerne
HOTEL
HUMOR|Sans for sjov
KALENDER|Planlægger
KANEL|Sneglens krydderi
KARAMEL|Sød brun sauce
KASSE|Æske
KASTANJE|Efterårsfund
KATEDRAL|Stor kirke
KJOLE|Sommer-___
KLOKKE|ikon:bell
KNAP|Lukker skjorten
KOMET|Hale-stjerne
KONCERT|Live-musik
KYSSE|Smaske
LAKRIDS|Sort slik
LAMPE|Lysgiver
LATTER|Grin
LEGENDE|Myte
LEKTIE|Hjemmearbejde
LILLA|Lavendelfarve
LINSE|Kontakt-___
LOTTO|Spil om millioner
LYKKE|Held
LÆRER|Underviser
MAGNET|Køleskabs-pynt
MANDEL|Marcipanens nød
MARKED|Torvehandel
MASKE|Halloween-ansigt|Skjuler ansigtet|!Fantomets kendetegn
MELODI|Tone-række
MENTOR|Vejleder
METAL|Jern f.eks.
MINDE|Erindring
MODEL|Catwalk-gænger
MOTOR|Bilens hjerte
MUSEUM|Louisiana f.eks.
NABO|Ved siden af
NERVE|Spænding
ORANGE|Appelsinfarvet
ORDEN|Ryddelighed
ORKAN|Værre end storm
OSTERIA|Italiensk spisested
PALME|Strandtræ
PANDE|Over øjnene
PAPIR|Ark
PARK|Grønt område
PERLE|Smykkekugle
PIRAT|Sørøver
PLANET|Jorden f.eks.
POESI|Ord som musik
PRINS|Kongesøn
PROSA|Ikke vers
RAMME|Billedkant
REGEL|Lov
REJSE|Tur
RIDDER|Mand i rustning
ROLIG|Chill
RUIN|Forfaldent slot
RYTME|Takt
SANDAL|Sommersko
SILKE|Fint stof
SIRENE|Havfrue eller alarm
SKALA|Do-re-mi-række
SKOLE|Lærested
SLANGE|Kaa f.eks. (Junglebogen)
SOFA|Hyggemøbel
SOLDAT|Kriger
SONET|14-linjers digt
SPEJL|___, ___ på væggen|Viser dig selv|!Snehvide-dronningens rådgiver
STEARIN|Lys-materiale
STJERNE|ikon:star|___ for en aften
STRIK|Sweater-hobby
SØSTER|Lille-___
TALENT|Evne
TANTE|Mosters titel
TEATER|Scenekunst
TELT|Roskilde-bolig
TENNIS|Wimbledon-sport
TIGER|Shere Khan f.eks.
TOMAT|Ketchup-råvare
TORDEN|Buldrer efter lynet
TRAKTOR|Bondens køretøj
TROMME|ikon:drum
TULIPAN|Hollandsk forårsblomst
TURIST|Nyhavn-gæst
VAFFEL|Is-bæger
VANILJE|Is-smag
VERDEN|Kloden
VINTER|Mørk årstid
VIOLIN|Spillemandens instrument
VITAMIN|C i appelsinen
VULKAN|ikon:volcano
ÆRLIG|Oprigtig
ØRKEN|Sahara|Tørt, goldt landskab|!Sahara f.eks.
ØSTERS|Skaldyr med perle
ANSIGT|Face
TANGO|Dans fra Argentina
SALSA|Dans og dip
REGNBUE|ikon:rainbow
SOMMER|Havnebads-tid
EFTERÅR|Kanelsnegle-sæson
DESSERT|Dagens sidste ret
TERRASSE|Udeservering
ARKIV|Gemmested for papirer
ATELIER|Kunstnerens værksted
BALKON|Udsigtsplads
LAGEN|Sengeklæde
SPISE|Indtage
DRIKKE|Skåle og ___
SOVE|Nappe
SKRIVE|Bruge pennen
DANSE|Svinge sig
SYNGE|Karaoke-aktivitet
GRINE|Le højt
LYTTE|Høre efter
DRØMME|Fantasere i søvne
ELSKE|Holde af
ALDRIG|Ikke en eneste gang
ALTID|Hele tiden
SAMMEN|Os to
NÆSTEN|Ikke helt
SNART|Om lidt
STADIG|Endnu
TIDLIG|Før tid
SENT|Efter tid
NATTEN|Hele ___ igennem
DAGEN|Grib ___
MORGEN|Godmorgen-tid
AFTEN|Når solen går ned
TIRSDAG|Ugens anden dag
SØNDAG|Hviledag
MANDAG|Ugens første dag
MAJ|Forårsmåned
JUNI|Sommermåned
JULI|Feriemåned
JUL|December-fest
JAKKE|Overtøj
JEANS|Denim-bukser
JERN|Metal
JORD|Muld
JUBEL|Begejstring
JOKER|Spillekort
JUICE|Presset frugt
JAZZ|Swing-musik
JAGT|Jægerens tur
ÆSKE|Kasse med låg
ÆRT|Grøn bælgfrugt
ÆLDRE|Mere gammel
VÆRELSE|Rum
KÆRESTE|Daniel f.eks.
KÆRLIGHED|Love
ØKO|Økologisk, kort|Miljøvenlig forkortelse|!Det røde Ø-mærkes ord
GRØN|Plantefarve
HØNE|Hun lægger æg
BØRN|Unger
KØKKEN|Madrum
MØBEL|Sofa f.eks.
DØGN|Nat og dag i alt
SKØN|Smuk
TØRST|Vandtrang
HØST|Efterår på marken
MÅNE|Nattens lampe
HÅND|ikon:hand
GÅDE|Mysterium
BÅL|Sankthans-ild
TÅGE|Dis
LÅGE|Port i hegnet
SPÅ|Forudsige
BLÅBÆR|Skovbær
GÅRD|Bondehus

DUN|Fyld i dynen|Kyllingens første fjer|Edderfuglens bidrag

## slang
RIZZ|Charme (Gen Z)
SLAY|Gøre det vildt godt
ICK|Pludselig crush-afsky
MID|Middelmådig
SUS|Mistænkelig
NPC|Kedelig baggrundsfigur
GOAT|Den bedste nogensinde
FOMO|Frygt for at gå glip
YOLO|Man lever kun én gang
VIBE|Stemning
CRINGE|Pinligt
BESTIE|Bedste ven
DELULU|Delusional, kort
STAN|Superfan
MEME|Internetjoke
VIRAL|Spreder sig hurtigt
LOL|Griner højt
OMG|Åh gud!|!Hashtag-gisp
BAE|Kæreste (slang)
GHOSTE|Forsvinde uden et ord
EKS|Tidligere kæreste|Min ___ fra gymnasiet|Ham, man ikke skriver til kl. 2
DM|Privat besked
SLOWBURN|Langsom romance
BRAINROT|Scroll-hjerne
GIRLDINNER|Snack-aftensmad
SOFTLAUNCH|Diskret kæreste-reveal
FLEX|Prale
SIMP|Overdrevent forelsket
SITUATION|___ship (halvt forhold)
MAIN|___ character energy
SPILL|Tea, gossip
TEA|Gossip (slang)
BASIC|Mainstream
EXTRA|Overdrevet
SHADE|Subtil spydighed
LEWK|Look, stavet sjovt
SERVE|___ cunt / levere
ERA|I'm in my villain ___
CORE|Æstetik-endelse
NEPOBABY|Kendisbarn med genvej
REDFLAG|Advarselstegn
GREENFLAG|Godt tegn
GLOWUP|Forvandling

## kbh
NØRREBRO|Bydel med Jægersborggade
VESTERBRO|Kødbyens bydel|Jul på ___ (julekalender, 2003)
ØSTERBRO|Bydel med Fælledparken
AMAGER|Ø med lufthavn
VALBY|Bydel, 2500
CHRISTIANIA|Fristad siden 1971
NYHAVN|Kanal med farvede huse
KØDBYEN|Natteliv på Vesterbro
REFSHALEØEN|Værftsø, nu street food
METRO|Førerløst tog
CYKEL|Byens transportmiddel
LADCYKEL|Cykel med kasse
HAVNEBAD|Sommerdyp i byen
TIVOLI|Have siden 1843
BAKKEN|Ældste forlystelsespark
ROSENBORG|Slot med kronjuveler
AMALIENBORG|Kongens adresse
STRØGET|Gågade i city
NØRREPORT|Travl station
ELMEGADE|Café-gade på Nørrebro
ASSISTENS|___ Kirkegård
SUPERKILEN|Park med rød plads
SØERNE|Løbetur rundt om ___
KASTELLET|Stjerneformet fæstning
JUNO|Østerbro-bageri
HART|Richard ___ Bageri
PROLOG|Kaffebar i Kødbyen
MIRABELLE|Bageri i Guldbergsgade
ONSDAGSSNEGL|Sankt Peders hit
KARDEMOMMEBOLLE|Byens hippeste knude
KANELSNEGL|Morgenbrøds-klassiker
TEBIRKES|Morgenbrød med birkes
SPANDAUER|Morgenbrød med creme
SNEGL|Kanel-bagværk
SMØRREBRØD|Dansk frokostklassiker
RUGBRØD|Mørkt dansk brød
FLØDEBOLLE|Skum i chokolade
BRYGGEN|Islands ___
HAVNEN|Inderhavn-område
KBH|Byen, forkortet
KØBENHAVN|Theas by
BAGERI|Hvor surdejen bor
SURDEJ|Brødets sure start

## kaffe
ESPRESSO|Lille stærk kop
CORTADO|Espresso + skvæt mælk
FLATWHITE|Australsk kaffe
LATTE|Mælkekaffe
CAPPUCCINO|Skummende italiener
CREMA|Skum på espresso
BARISTA|Kaffekunstner
ARABICA|Kaffebønne
ROBUSTA|Kaffebønne med kick
FILTER|___kaffe
AEROPRESS|Kaffe-sprøjte
CHEMEX|Glas-kaffebrygger
HAVREMÆLK|Latte-alternativ
KOFFEIN|Kaffens kick
BØNNE|Kaffens råvare
MOKA|___-kande
MATCHA|Grøn te-latte
CHAI|Krydret te-latte
KAFFE|Fra arabisk qahwa
KOP|Til kaffen
CAFE|Kaffested
CAFEAULAIT|Fransk mælkekaffe
RISTE|Brænde bønner

## bøger
ZEUS|Græsk gudekonge|!Herkules' far
EROS|Kærlighedsgud|!Amors græske navn
AMBROSIA|Gudernes føde
ARGUS|Hundredøjet vægter|!___ Filch (Hogwarts' pedel)
KERBEROS|Underverdenens trehovedede hund|!Forbillede for Fluffy i Harry Potter
LETHE|Glemslens flod
MOIRER|Skæbnegudinder
NEMESIS|Gengældelsens gudinde|!Ærkefjende
ORAKEL|Delfis spåsted
STYX|Flod i dødsriget
TANTALOS|Dømt til evig pine i græsk mytologi|!Gav navn til grundstoffet tantal
PALLAS|Tilnavn for Athene
EPITAF|Gravskrift
TROKÆ|Versefod med tryk først
ZEUGMA|Retorisk figur med fælles ordled
PARADOKS|Tilsyneladende selvmodsigelse
ANAKRONISME|Tidsmæssig fejlplacering|!Armbåndsur i en vikingefilm
ROONEY|Sally ___
NORMALPEOPLE|Rooney-roman
INTERMEZZO|Rooney-roman 2024
CONNELL|Fyren i Normal People
MARIANNE|Pigen i Normal People
LOUIS|Édouard ___
EDDY|Færdig med ___
HENRY|Emily ___
BEACHREAD|Emily Henry-roman
HOLTEN|Emma ___
RAVN|Olga ___
HELLE|Forf. til "Rødby-Puttgarden"
SMITH|Patti ___
JUSTKIDS|Patti Smith-erindringer
ROMER|Knud ___
HANKANG|Nobelpristager 2024
VEGETAREN|Han Kang-roman
KUANG|R.F. ___
BABEL|Kuang-roman
YELLOWFACE|Kuang-satire
ANTIGONE|Sofokles-heltinde
MEDEA|Euripides' hævner
ØDIPUS|Giftede sig med mor
ELEKTRA|Agamemnons datter
KATARSIS|Tragediens renselse
HUBRIS|Græsk overmod
ILIADEN|Homers krigsepos
ODYSSEEN|Ti års hjemrejse
HOMER|Blind digter
SAPPHO|Lyriker fra Lesbos
FOURTHWING|Romantasy om drager
XADEN|Violets drage-crush
VIOLET|Fourth Wing-heltinde
ACOTAR|Maas-serie, kort
RHYSAND|Night Court-hottie
FEYRE|ACOTAR-heltinde
MAAS|Sarah J. ___
CELAENA|Throne of Glass-heltinde
TWILIGHT|Vampyr-saga
EDWARD|Glimtende vampyr
BELLA|Swan i Forks
JACOB|Team ___
FORKS|Twilight-by
ROMANTASY|Romantik + fantasy
SMUT|Krydret scene
BOOKTOK|Læse-TikTok
TROPE|Fast fortællemønster
TBR|Læseliste, kort
DNF|Opgivet bog, kort
AUSTEN|Jane ___
DARCY|Mr. ___|!Mark ___ i rensdyrsweater (Bridget Jones)
TOLSTOJ|Russisk mesterforfatter
KARENINA|Anna ___
PROUST|Madeleine-forfatter
BLIXEN|Karen ___
SPINE|Bogryg (eng.)
FORLAG|Udgiver bøger
BOGKLUB|Læsegruppe
KINDLE|E-bogslæser
BIBLIOTEK|Gratis bøger

## etymologi
ARKAISME|Forældet udtryk|!"Thi" f.eks.
EUFEMISME|Formildende omskrivning|!"Gået bort" f.eks.
HOMONYM|Ord med samme form som et andet|!"Får" og "får" f.eks.
ONOMASTIK|Læren om egennavne
SYNEKDOCHE|Del for helhed (retorik)
ODEUR|Lugt|!Fransk låneord for duft
RÆSON|Fornuft|!Der er ingen ___ i det
ETYMOLOGI|Ordenes oprindelse
HYGGE|Fra norrønt hyggja
VINDUE|Oprindeligt 'vind-øje'
TORSDAG|Thors dag
ONSDAG|Odins dag
FREDAG|Friggs dag
LØRDAG|'Badedag' på oldnordisk
BERSERK|Bjørneskjorte-kriger
PANIK|Fra guden Pan
NARCIS|Påskeblomst opkaldt efter forfængelig yngling
EKKO|Nymfe der gentog
TITAN|Græsk kæmpe
MUSIK|Fra muserne
MUSE|Inspirerende gudinde
AMOK|Malajisk raseri
ROBOT|Tjekkisk: tvangsarbejde
ALGEBRA|Fra arabisk al-jabr
SUKKER|Sødt fra sanskrit
SLOGAN|Gælisk krigsråb
LÅNEORD|Ord fra andet sprog
NEOLOGISME|Helt nyt ord
DIALEKT|Egnssprog|Lokal sprogvariant|!Sønderjysk f.eks.
SLANG|Gadesprog
SALÆR|Fra latin: salt-penge
KAOS|Græsk: tomrum
PALINDROM|Kan læses begge veje|Læses ens begge veje|!Navnet ABBA er et
TABU|Fra tongansk
SNOB|Fin på den, siden 1800-tallet

## gossip
TAYLOR|Swift med Travis
TRAVIS|Kelce med Taylor
KELCE|Travis ___
SWIFTIE|Taylor-fan
SELENA|Gomez, ex-Bieber
BIEBER|Justin ___
HAILEY|Bieber, Rhode-stifter
RHODE|Haileys skønhedsbrand
ZENDAYA|Euphoria-stjerne
HOLLAND|Tom ___, Spider-Man
KYLIE|Jenner, makeup-mogul
TIMOTHEE|Chalamet, fornavn
CHALAMET|Timothée ___
DUALIPA|Popstjerne fra London
BENNIFER|Ben + Jennifer
BRANGELINA|Brad + Angelina
KIMYE|Kim + Kanye
KARDASHIAN|Kim ___
KANYE|Ye, før navneskiftet
JLO|Jennifer Lopez
STYLES|Harry ___
WILDE|Olivia ___ (+Harry)
RODRIGO|Olivia ___
SABRINA|'Espresso'-Carpenter
CHARLI|___ XCX
BRAT|Charli XCX-sommer
BEYONCE|Queen B
RIHANNA|Fenty-dronning
ROCKY|A$AP ___
SHAKIRA|'Hips Don't Lie'
PIQUE|Shakiras eks
GOSSIP|Sladder
SLADDER|Gossip
DICAPRIO|Leo, Titanic-stjerne
MØ|Dansk popstjerne|Karen Marie Ørsted, kendt som|!"Lean On"-sangerinde
MEDINA|Dansk popdronning
FREDERIK|Konge siden 2024
MARY|Dronning fra Tasmanien
CHRISTIAN|Kronprins
ISABELLA|Prinsesse
PAPARAZZI|Kendis-fotografer
BREAKUP|Slut på forholdet
SPLIT|Brud, tabloid-ord
REDCARPET|Glamourgang

## pop
SUCCESSION|HBO-drama om Roy-familien
WHITELOTUS|HBO-hotel
EUPHORIA|Zendayas HBO-serie
BARBIE|Gerwig-film 2023
KEN|Barbies kæreste
OPPENHEIMER|Barbenheimer-halvdel
SALTBURN|Keoghan-film 2023
THEBEAR|'Yes, chef!'-serie
CHEF|Yes, ___!
FLEABAG|Waller-Bridge-serie
BORGEN|Dansk politisk drama
SKAM|Norsk teenserie
LOVEISLAND|Datingshow på ø
NETFLIX|Streamingtjeneste
HBO|Max-streamer
TIKTOK|Kort video-app
REEL|Instagram-video
STORY|24-timers opslag
LABUBU|Grinende samlefigur
STANLEY|Kult-krus
DUBAI|___-chokolade
PILATES|Reformer-træning
PADEL|Ketsjersport
LØBEKLUB|Ny dating-arena
BEREAL|Ægte foto-app
SPOTIFY|Musikapp
WRAPPED|Spotify-årsopgørelse
PLAYLIST|Spilleliste
AESTHETIC|Æstetik
EUROVISION|Sangkonkurrence
OSCAR|Filmpris
GRAMMY|Musikpris
CANNES|Filmfestival
MEMES|Internetjokes
PODCAST|Lyd-show
INFLUENCER|Lever af likes
VINYL|Plade-comeback
SEINFELD|Show om ingenting

## rejser
PARIS|Lysets by
LYON|Gastro-hovedstad
ROM|Den evige stad|Italiens hovedstad
ATHEN|Akropolis-by
LISSABON|Pastel de nata-by
PORTO|Portvinsby
SEVILLA|Andalusisk by
NAPOLI|Pizzaens by
SICILIEN|Etnas ø
KRETA|Minoisk ø
AMALFI|Kyst med citroner
TOKYO|Japans hovedstad
KYOTO|Tempelby
BALI|Indonesisk ø
BANGKOK|Thailands hovedstad
INTERRAIL|Togrejse i Europa
PAS|Rejsedokument
VISUM|Indrejsetilladelse
KUFFERT|Rejsetaske
HOSTEL|Billig overnatning
JETLAG|Træthed efter flyvning
GATE|Lufthavnsudgang
KASTRUP|KBH's lufthavn
FERIE|Fri fra arbejde
CHARTER|Pakkerejse
RYGSÆK|Backpackerens taske
OSLO|Norges hovedstad
BERLIN|Techno-hovedstad
ISTANBUL|By på to kontinenter

## historie
ÆRA|Tidsperiode|!Ny ___ (nyt kapitel)
ODIN|Asernes overhoved|!Ofrede et øje for visdom
LOKI|Nordisk gud med list|!Tom Hiddlestons gud
EDDA|Nordisk litteraturværk|!Snorres ___
SAXO|Dansk historieskriver|!Skrev om Amled (Hamlet)
RIBE|Gammel dansk by|!Danmarks ældste by
FYN|Dansk ø|!H.C. Andersens ø
MØN|Ø med berømte klinter|!Ø med Liselund
SKJALD|Nordisk digter|!Vikingernes hofdigter
VALKYRIE|Vælger faldne krigere|!Odins skjoldmø
GORM|Den Gamle
HARALD|Blåtand
BLÅTAND|Bluetooth-navnebror
JELLING|Runesten-sted
RUNE|Gammelt skrifttegn|!Futhark-tegn
VIKING|Nordisk sørøver
KNUD|Den Store
VALDEMAR|Konge, Sejr
DANNEBROG|Faldt fra himlen
MARGRETHE|Abdicerede i 2024
KALMAR|___unionen 1397
RUNDETÅRN|Christian 4.s tårn
STRUENSEE|Lægen og dronningen
GRUNDLOV|1849-forfatning
DYBBØL|Slag i 1864
SLESVIG|Tabt i 1864
BESÆTTELSE|1940-45
GENFORENING|1920
SOLVOGNEN|Trundholm-fund
GULDHORN|Fund fra Gallehus
MOSELIG|Tollundmanden f.eks.
ABSALON|Grundlagde København|___s Hemmelighed (DR-julekalender)
ROSKILDE|Kongernes gravkirke
HAMLET|Prins af Danmark
KRONBORG|Hamlets slot
GRUNDTVIG|Højskolefar
KIERKEGAARD|Angst-filosof
ANDERSEN|H.C., eventyrdigter
TYCHO|___ Brahe

## sten
GRANIT|Bornholms grundfjeld
FLINT|Stenalderens kniv
RAV|Danmarks guld|!Nordens guld
KRIDT|Møns Klint-materiale
KALK|Stevns Klint-bjergart
BASALT|Vulkansk bjergart
OBSIDIAN|Vulkansk glas
KVARTS|Sandets mineral
GLIMMER|Glitrende mineral
FELDSPAT|Almindeligt mineral
MARMOR|Michelangelos sten
SKIFER|Tagsten
SANDSTEN|Sedimentær sten
LAVA|Flydende sten
MAGMA|Lava under jorden
AMETYST|Lilla kvarts
JADE|Kinesisk grøn sten|Grøn ædelsten
ONYKS|Sort-stribet sten
OPAL|Regnbuesten
RUBIN|Rød ædelsten
SAFIR|Blå ædelsten
SMARAGD|Emerald på dansk|Grøn ædelsten
DIAMANT|Hårdeste mineral
GEODE|Hul sten m. krystaller
FOSSIL|Forstenet fortid
MOLER|Furs fossil-ler
ISTID|Formede Danmark
MORÆNE|Istids-bakke
VANDREBLOK|Sten slæbt af isen
KRYSTAL|Ordnet mineral
MINERAL|Stens byggesten
GEOLOGI|Læren om sten
MOHS|Hårdhedsskala
SEDIMENT|Aflejret materiale
STEN|Theas nye interesse|!De vises ___
PIMPSTEN|Flydende vulkansten
TALKUM|Blødeste mineral
PYRIT|Narreguld
BJERGART|Sten-type
KLIPPE|Stor sten
ROCK|Sten, eng.

## natur
ELV|Flod, især i Norge|Norsk flod
RÆV|Rødt rovdyr|!Mikkel ___
TANG|Havets plantevækst|!Kaldes nori på sushi
ODDER|Svømmende rovdyr|!Hav___ holder poter, når de sover
KRAGE|Sort fugl|!Klog fugl, der kan genkende ansigter
SAHARA|Stor ørken|!Arabisk for "ørkener"
ISOBAR|Linje med samme lufttryk|!Vejrkortets linje
ZENIT|Højeste punkt på himlen|!Karrierens højdepunkt
PERIGÆUM|Banens punkt nærmest Jorden
BØG|Nationaltræ
SKOV|Hvor bøgen bor
KLINT|Stejl kyst
MOSE|Våd lavning
HEDE|Lyngklædt land
LYNG|Hedens plante|Hedeplante|!Farver heden lilla i august
KLIT|Sandbakke ved havet
FJORD|Indskåret havarm|Havarm|!Norsk eksportord til hele verden
ODDE|Smal landtange
REV|Undersøisk banke
SVAMP|Kantarel f.eks.
KANTAREL|Gul skovsvamp
RÅDYR|Bambis slægtning
EGERN|Nøddesamler
GRÆVLING|Stribet nattedyr
SVANE|Nationalfugl
STÆR|Sort sol-fugl
SORTSOL|Stære-dans
NORDLYS|Grønt himmelfænomen
VADEHAV|UNESCO-natur
SKOVBUND|Mosset underlag
HAVØRN|Stor rovfugl
EGETRÆ|Træ med agern
MOS|Grønt tæppe

## fransk
CROISSANT|Halvmåne af smør
BAGUETTE|Lang fransk
BRIOCHE|Sødt smørbrød
RATATOUILLE|Grøntsagsret og rottefilm
COQAUVIN|Hane i vin
CONFIT|Langtidskogt and
BEARNAISE|Sauce til bøf
ROUX|Mel og smør
SOUFFLE|Luftig ovnret
BRULEE|Crème ___
TARTAR|Råt hakket kød
ESCARGOT|Snegl på fransk
MOULES|___ frites
FRITES|Pommes ___
BISTRO|Fransk spisested
BRASSERIE|Fransk ølrestaurant
JULIA|___ Child
CAMEMBERT|Normandiets ost
BRIE|Blød fransk ost
COMTE|Hård fransk ost
CREPE|Tynd pandekage
GALETTE|Bretonsk crêpe
MACARON|Farverig mandelkage
ECLAIR|Aflang choux
QUICHE|Lorraine-tærte
TARTE|___ Tatin
SOMMELIER|Vinekspert
TERROIR|Vinens jordbund
BORDEAUX|Rødvinsregion
BOURGOGNE|Pinot noir-region
CHAMPAGNE|Bobler
MADELEINE|Proust-kage
BEURRE|Smør på fransk
BONAPPETIT|Velbekomme!
PAIN|Brød på fransk
VIN|Rød eller hvid
OEUF|Æg på fransk

## film
HARRYPOTTER|Drengen der overlevede
HOGWARTS|Troldmandsskole
HERMIONE|Klogeste i Gryffindor
DUMBLEDORE|Hogwarts-rektor
VOLDEMORT|Han-som-ikke-må-nævnes
QUIDDITCH|Sport på koste
GRYFFINDOR|Harrys kollegium
SNAPE|"Always"-professor
RON|Harrys rødhårede ven
HAGRID|Halvkæmpe med paraply
DOBBY|Fri husalf
SHREK|Grøn trold i en sump
FIONA|Shreks prinsesse
ÆSEL|Shreks snakkesalige ven|Gråt lastdyr
DRAGE|Æsels kæreste i Shrek|Ildspruttende
LOVEACTUALLY|Jule-romcom fra 2003|!Julefilm med Hugh Grant som premierminister
GRANT|Hugh ___
NATALIE|Premierministerens crush
PRETTYWOMAN|Julia Roberts på Rodeo Drive
ROBERTS|Julia ___
VIVIAN|Pretty Woman-heltinde
GERE|Richard ___
BATMAN|Bruce Waynes alter ego
JOKER|Heath Ledgers rolle|Spillekort
GOTHAM|Batmans by
NOLAN|Inception-instruktør|Christopher ___
LEDGER|Heath ___
BALE|Christian ___ (Batman)
ALFRED|Bruce Waynes butler
FRODO|Ringbærer
SAM|Frodos trofaste ven
GANDALF|Grå troldmand
MORDOR|Saurons land
GOLLUM|"Min skat!"-væsen
HOBBIT|Fodhåret halvling
ARAGORN|Kongen der vender tilbage
LEGOLAS|Elver-bueskytte
RING|!Frodos byrde|ikon:ring
CASABLANCA|Bogart-klassiker
RICK|___'s Café Américain
BOGART|Humphrey ___
ILSA|Ingrid Bergmans Casablanca-rolle
BERGMAN|Ingrid ___
GUSTAVE|M. ___ (Grand Budapest)
ANDERSON|Wes ___
ZUBROWKA|Grand Budapests land
LOBBYBOY|Zeros job (Grand Budapest)
SIMBA|Løvernes konge-unge
MUFASA|Simbas far
SCAR|Simbas onde onkel
TIMON|Surikat med "Hakuna Matata"
PUMBAA|Vortesvin med Timon
NALA|Simbas veninde
HAKUNAMATATA|"Ingen bekymringer"
CAGE|Nicolas ___ (National Treasure)
KENAI|Bjørnebrødre-helt
KODA|Lille bjørn i Bjørnebrødre
MUS|___ i eget hus
SULLEY|Blåt monster med horn
BOO|Lille pige i Monsters, Inc.
WAZOWSKI|Mike ___
ADDAMS|Familien ___
WEDNESDAY|Addams-datter
MORTICIA|Addams-mor
GOMEZ|Addams-far
FESTER|Onkel ___
INCEPTION|Drøm i drømmen
TOTEM|Snurretop i Inception
COBB|Dom ___ (Inception)
SALLY|When Harry Met ___
RYAN|Meg ___
INTERSTELLAR|Nolan-film i rummet
COOPER|Interstellars pilot
MURPH|Coopers datter
ORMEHUL|Interstellar-genvej
TARS|Robot i Interstellar
ANDIE|How to Lose a Guy-heltinde
HUDSON|Kate ___
ROMCOM|Romantisk komedie
POPCORN|Biograf-snack

## ordsprog
HÅRENE|Man skal ikke skue hunden på ___
VINDER|Den der intet vover, intet ___
ENDER|Alt er godt, der ___ godt
LEGER|Lige børn ___ bedst
BÆKKE|Mange ___ små gør en stor å
MUND|Morgenstund har guld i ___
TORNE|Ingen roser uden ___
BLIND|Kærlighed gør ___
GLIMRER|Det er ikke guld alt, hvad der ___
ALDRIG|Bedre sent end ___
SÅR|Tiden læger alle ___
BRØD|Den enes død, den andens ___
STAMMEN|Æblet falder ikke langt fra ___
ØRER|Små gryder har også ___|Spidse ___
BADEVANDET|Smid ikke barnet ud med ___
GLASHUS|Kast ikke med sten, når du sidder i et ___
TAGET|Hellere én fugl i hånden end ti på ___
BEDST|Ude godt, men hjemme ___|Den der ler sidst, ler ___
MESTER|Øvelse gør ___
MADEN|Mange kokke fordærver ___
RØG|Ingen ___ uden ild
KÆKKE|Lykken står den ___ bi
RUSTER|Gammel kærlighed ___ aldrig
RÅD|Kommer tid, kommer ___
FORGÅR|Ondt ukrudt ___ ikke
LÆST|Skomager, bliv ved din ___
BJØRNEN|Sælg ikke skindet, før ___ er skudt
MAGE|Krage søger ___
GRUND|Stille vand har dyb ___
VÆRKET|Lyst driver ___
VEJ|Hvor der er vilje, er der ___
JERNET|Man skal smede, mens ___ er varmt
GRØD|Gå som katten om den varme ___
SMÆK|Slå to fluer med ét ___
FØDDER|Få kolde ___
TYREN|Tage ___ ved hornene
RINGEN|Kaste håndklædet i ___
LAVEST|Springe over, hvor gærdet er ___
SOMMERFUGLE|Have ___ i maven
HAP|Det er hip som ___
SVIN|Kaste perler for ___
HIMMEL|Være i den syvende ___
KÆP|Stikke en ___ i hjulet
SPINATEN|Træde i ___
ÅEN|Gå over ___ efter vand
NÆSEN|Have ben i ___
ÆBLE|Bide i det sure ___
CIGAR|Tæt på, men ingen ___
SPILLET|Have en finger med i ___
KAM|Skære alle over én ___|Redskab til håret|!Hanens røde top
KRUDTET|Holde ___ tørt
VÆGGEN|Male fanden på ___
KORTENE|Lægge ___ på bordet
ELEFANT|Gøre en myg til en ___
KANON|Som skudt ud af en ___
STEN|Sove som en ___
FISK|Sund som en ___
DØR|Dum som en ___
PIND|Stiv som en ___
BOG|Klog som en ___
KIRKEROTTE|Fattig som en ___
TOMAT|Rød som en ___
SKOEN|Hvor ___ trykker
TUNGEN|Have hjertet på ___
LUFTEN|Gribe noget ud af ___
NÅL|Lede efter en ___ i en høstak
BUSKEN|Slå på ___
HOVEDET|Ramme sømmet på ___

## citater
KID|"Here's looking at you, ___"
WORLD|"Of all the gin joints in all the towns in all the ___"
SAM|"Play it, ___"
FRIENDSHIP|"This is the beginning of a beautiful ___"
HAVING|"I'll have what she's ___"
FRIENDS|"Men and women can't be ___" (Harry & Sally)
SERIOUS|"Why so ___?"
VILLAIN|"...live long enough to see yourself become the ___"
FALL|"Why do we ___, Bruce?"
PASS|"You shall not ___!"
MORDOR|"One does not simply walk into ___"
PRECIOUS|Gollums "My ___"
MATATA|"Hakuna ___"
ARE|"Remember who you ___" (Løvernes Konge)
ONIONS|"Ogres are like ___"
ROLL|"Somebody once told me the world is gonna ___ me"
PATRONUM|"Expecto ___!"
LEVIOSA|"It's ___, not Levio-SA!"
ALWAYS|"After all this time?" "___."
HARRY|"You're a wizard, ___"|Indbrudstyv i "Alene hjemme"
MANAGED|"Mischief ___"
PERFECT|"To me, you are ___" (Love Actually)
AROUND|"Love actually is all ___"
BIG|"Big mistake. ___. Huge!"
DEEPER|"We need to go ___" (Inception)
NIGHT|"Do not go gentle into that good ___"
SPACE|"Love ... transcends dimensions of time and ___"
KITTY|Boos navn for Sulley
KOOKY|"They're creepy and they're ___"
INDEPENDENCE|"I'm gonna steal the Declaration of ___"
FEAR|"Rudeness is merely an expression of ___"
FERN|"You lost the love ___!"
LAMB|"And so the lion fell in love with the ___"
EGON|"Skide godt, ___!"
PLAN|Egon Olsen: "Jeg har en ___"

## navne
SWIFT|Taylor ___
LIPA|Dua ___
EILISH|Billie ___
PASCAL|Pedro ___
MESCAL|Paul ___ (Normal People)
ROBBIE|Margot ___
GOSLING|Ryan ___
STONE|Emma ___
GAGA|Lady ___
MARS|Bruno ___
GRANDE|Ariana ___
JENNER|Kendall ___
ANISTON|Jennifer ___
PITT|Brad ___
HANKS|Tom ___
MIKKELSEN|Mads ___
GARFIELD|Andrew ___
PUGH|Florence ___
ABRAMS|Gracie ___
ROAN|Chappell ___
CARPENTER|Sabrina ___
DIOR|Christian ___
CHANEL|Coco ___
OLSEN|Egon ___
SHEERAN|Ed ___
ED|___ Sheeran


## logoer
NETFLIX|logo:netflix
SPOTIFY|logo:spotify
APPLE|logo:apple
NIKE|logo:nike
ADIDAS|logo:adidas
PUMA|logo:puma
STARBUCKS|logo:starbucks
MCDONALDS|logo:mcdonalds
INSTAGRAM|logo:instagram
TIKTOK|logo:tiktok
SNAPCHAT|logo:snapchat
PINTEREST|logo:pinterest
WHATSAPP|logo:whatsapp
YOUTUBE|logo:youtube
AIRBNB|logo:airbnb
TESLA|logo:tesla
AUDI|logo:audi
FERRARI|logo:ferrari
SHELL|logo:shell
REDBULL|logo:redbull
TWITCH|logo:twitch
DISCORD|logo:discord
REDDIT|logo:reddit
TINDER|logo:tinder
DUOLINGO|logo:duolingo
GOOGLE|logo:google
FIREFOX|logo:firefox
CHROME|logo:googlechrome
WIKIPEDIA|logo:wikipedia
PAYPAL|logo:paypal
MASTERCARD|logo:mastercard
PLAYSTATION|logo:playstation
STRAVA|logo:strava
RYANAIR|logo:ryanair
LUFTHANSA|logo:lufthansa
TOYOTA|logo:toyota
HONDA|logo:honda
HYUNDAI|logo:hyundai
SKODA|logo:skoda
RENAULT|logo:renault
GOODREADS|logo:goodreads
LETTERBOXD|logo:letterboxd
AUDIBLE|logo:audible
THREADS|logo:threads
FACEBOOK|logo:facebook
SHAZAM|logo:shazam
SOUNDCLOUD|logo:soundcloud
TIDAL|logo:tidal
DEEZER|logo:deezer
DROPBOX|logo:dropbox
CLAUDE|logo:claude
DELIVEROO|logo:deliveroo
TRIPADVISOR|logo:tripadvisor
REEBOK|logo:reebok
NOTION|logo:notion
FIGMA|logo:figma
VOLKSWAGEN|logo:volkswagen
NEWBALANCE|logo:newbalance
## viden
EPO|Forbudt præstationsfremmer|!Bjarne Riis' tilståede middel
ALI|Berømt bokser|!"Svæv som en sommerfugl"-bokser
ADAGIO|Langsomt musiktempo|!Albinonis berømte
FERMAT|Berømt matematiker|!Hans "sidste sætning" blev bevist af Andrew Wiles
MØLLEHØJ|Danmarks højeste punkt
REYKJAVIK|Islands hovedstad
CANBERRA|Australiens hovedstad
STOCKHOLM|Sveriges hovedstad
HELSINKI|Finlands hovedstad
NUUK|Grønlands hovedstad
TORSHAVN|Færøernes hovedstad
MERKUR|Planeten nærmest solen
JUPITER|Solsystemets største planet
MARS|Den røde planet
ILT|Grundstof med tegnet O
GULD|Grundstof med tegnet Au
SØLV|Grundstof med tegnet Ag
JERN|Grundstof med tegnet Fe
NILEN|Afrikas længste flod
STILLEHAVET|Verdens største ocean
EVEREST|Verdens højeste bjerg
GUDENÅ|Danmarks længste å
SJÆLLAND|Danmarks største ø (uden Grønland)
ARRESØ|Danmarks største sø
EINSTEIN|Relativitetsteoriens far
NEWTON|Æblet og tyngdekraften
DARWIN|Evolutionsteoriens far
LEONARDO|Mona Lisas maler, fornavn
MUNCH|Maleren bag "Skriget"
VANGOGH|Maleren bag "Solsikker"
WARHOL|Pop art-kunstner med suppedåser
BEETHOVEN|Komponist, døv i sine sidste år
MOZART|Komponist af "Tryllefløjten"
SHAKESPEARE|Forfatter af "Hamlet"
YEN|Japans valuta|!Tokyo-valuta
PUND|Storbritanniens valuta
EURO|EU's fælles valuta
WASHINGTON|USA's første præsident
ARMSTRONG|Første menneske på månen
RINGO|Beatles' trommeslager
THOR|Nordisk gud med hammer
AFRODITE|Græsk kærlighedsgudinde
AMOR|Romersk kærlighedsgud
HADES|Græsk gud for dødsriget
HUDEN|Kroppens største organ
BAMBUS|Pandaens føde
GEPARD|Verdens hurtigste landdyr
BLÅHVAL|Verdens største dyr
ANTARKTIS|Kontinent med kejserpingviner
LONDON|Big Bens by
NEWYORK|Frihedsgudindens by
INDIEN|Taj Mahals land
PERU|Machu Picchus land
KINA|Den Kinesiske Murs land
ARGENTINA|Tangoens hjemland
SPANIEN|Flamencoens hjemland
ELLEVE|Spillere på et fodboldhold
LØBER|Skakbrik, der går på skrå
TÅRN|Skakbrik, der kan rokere
BIRDIE|Ét slag under par i golf
OKTOBER|Måned med Halloween
SKUDÅR|År med 29. februar
## titler
DAVINCI|"The ___ Code"
HAIL|"Project ___ Mary"
GAMES|"The Hunger ___"
PREJUDICE|"Pride and ___"
SENSIBILITY|"Sense and ___"
GATSBY|"The Great ___"
HUGO|"The Seven Husbands of Evelyn ___"
ROSES|"A Court of Thorns and ___"
GLASS|"Throne of ___"
WING|"Fourth ___"
FLAME|"Iron ___"
PEOPLE|"Normal ___"
YOU|"Beautiful World, Where Are ___"
READ|"Beach ___"
VACATION|"People We Meet on ___"
LOVERS|"Book ___" (Emily Henry)
PATIENT|"The Silent ___"
WOMEN|"Little ___"
WIND|"Gone with the ___"
RINGS|"The Lord of the ___"
PRADA|"The Devil Wears ___"
DEVIL|"The ___ Wears Prada"
TIFFANY|"Breakfast at ___'s"
MIA|"Mamma ___!"
DANCING|"Dirty ___"
HILL|"Notting ___"
DIARY|"Bridget Jones's ___"
BLONDE|"Legally ___"
GIRLS|"Mean ___"|"Gilmore ___"
NAME|"Call Me by Your ___"
MIND|"Eternal Sunshine of the Spotless ___"
LAND|"La La ___"
INC|"Monsters, ___"
WOMAN|"Pretty ___"
ACTUALLY|"Love ___"
BEGINS|"Batman ___"
KNIGHT|"The Dark ___"
CITY|"Sex and the ___"
GIRL|"Gossip ___"
THINGS|"Stranger ___"
THRONES|"Game of ___"
LOTUS|"The White ___"
BLACK|"Orange Is the New ___"
ANATOMY|"Grey's ___"
QUEENS|"The ___ Gambit"
BAD|"Breaking ___"
GAME|"Squid ___"
GREY|"Fifty Shades of ___"
MOON|"Twilight: New ___"
ASIANS|"Crazy Rich ___"
ONCE|"Everything Everywhere All at ___"
GUN|"Top ___"
SOCIETY|"Dead Poets ___"
HUNTING|"Good Will ___"
CLUB|"Fight ___"
FICTION|"Pulp ___"
WOLF|"The ___ of Wall Street"
ALONE|"Home ___"
HAVFRUE|"Den lille ___"
KLÆDER|"Kejserens nye ___"
ÆLLING|"Den grimme ___"
ÆRTEN|"Prinsessen på ___"
BANDEN|"Olsen-___"
CITRONEN|"Flammen og ___"
VISES|"Harry Potter og De ___ Sten"
HERRE|"Ringenes ___"
KONGE|"Løvernes ___"
HUS|"Mus i eget ___"
LØVEHJERTE|"Brødrene ___"
LANGSTRØMPE|"Pippi ___"
RØVERDATTER|"Ronja ___"
LØNNEBERG|"Emil fra ___"
## slang
NOCAP|Helt ærligt, Gen Z-style
CAP|Løgn på Gen Z-sprog|!"No ___" (Gen Z)
BUSSIN|Mega lækkert (Gen Z)
SKIBIDI|___ toilet (hjernedødt meme)
SIGMA|Ensom ulv-type (Gen Z)
MEWING|Kæbetræning fra TikTok
AURA|___ points (Gen Z)
ATE|"She ___ and left no crumbs"
CRUMBS|"Ate and left no ___"
PERIODT|Punktum med ekstra t
GIVING|"It's ___ main character"
ASSIGNMENT|"Understood the ___"
GRASS|"Go touch ___!"
RENTFREE|Lever ___ i mit hoved
PICKME|___ girl (vil være anderledes)
TRADWIFE|Retro-husmor på TikTok
GIRLMATH|Når udsalg = tjente penge
BEDROTTING|Ligge i sengen hele søndagen
DEMURE|"Very ___, very mindful"
MINDFUL|"Very demure, very ___"
COOKED|Færdig, fortabt (Gen Z)
GOATED|Den allerbedste (Gen Z)
YAPPING|Snakke uden stop (Gen Z)
GLAZING|Rose nogen alt for meget
OHIO|"Only in ___" (alt der er mærkeligt)
FANUM|___ tax (tage andres mad)
RIZZLER|Mester i charme
BET|Aftale! (Gen Z)|!Gen Z-ja
BRUH|Seriøst, bror?
BASED|Ærlig og ligeglad (Gen Z)
SHEESH|Imponeret udråb
LOWKEY|Lidt i det skjulte
HIGHKEY|Helt åbenlyst
VALID|Helt i orden (Gen Z)
VIBECHECK|Stemningstest
BEIGE|___ flag (hverken rødt eller grønt)
GRWM|Get ready with me, kort
POV|Synsvinkel på TikTok
IYKYK|Hvis du ved, så ved du
CLEANGIRL|Glat knold og guldøreringe-æstetik
MOBWIFE|Pels-og-leopard-æstetik
HOTGIRL|___ walk
OKBOOMER|Gen Z-svar til forældre
SKRRT|Bremselyd i rap
WALLAH|Jeg sværger (KBH-slang)
YALLA|Kom så! (KBH-slang)
SYGT|Mega fedt (slang)
HAMMER|___ godt (slang)
KÆFT|"___, det er godt!"
NEDEREN|"Det er sgu ___!"
KLAM|Ad, ulækker (slang)
CHILL|Afslappet

## pop
ANNA|Prinsesse i "Frost"
ELSA|"Let It Go"-dronning
OLAF|Snemand i "Frost"
NEMO|"Find ___"
DORY|Glemsom fisk i "Find Nemo"
CARS|Pixar-film med Lynet McQueen
ELF|Will Ferrell-julefilm
ADELE|"Hello"-sangerinde
SIA|"Chandelier"-sangerinde
ABBA|"Mamma Mia"-band
DRAKE|"Hotline Bling"-rapper
LIZZO|"Truth Hurts"-sangerinde
BTS|Koreansk boyband
ZAYN|Første der forlod One Direction
NIALL|Irsk One Direction-medlem
RIRI|Rihannas kælenavn
CARDI|___ B
NICKI|___ Minaj
DOJA|___ Cat
SZA|"Kill Bill"-sangerinde
LANA|___ Del Rey
LORDE|"Royals"-sangerinde
TATE|___ McRae
ELTON|___ John
MADONNA|"Like a Virgin"-dronning
CHER|"Believe"-diva
EMMY|Tv-branchens pris
BAFTA|Britisk filmpris
TONY|Broadways pris
MET|___ Gala
VOGUE|Anna Wintours blad
ELLE|Modeblad og fransk for "hun"
GUCCI|Italiensk modehus
FENDI|Modehuset bag Baguette-tasken
LOEWE|Spansk modehus
KIM|___ Kardashian
KRIS|___ Jenner
KHLOE|___ Kardashian
NEO|Helten i "The Matrix"
YODA|Lille grøn Jedi-mester
LEIA|Prinsesse i "Star Wars"
LUKE|___ Skywalker
BOND|"Navnet er ___. James ___."
HOLMES|Sherlock ___
RACHEL|Friends-frisure
ROSS|"We were on a break!"-fyr
JOEY|"How you doin'?"-ven
MONICA|Friends-kok
PHOEBE|"Smelly Cat"-sangerinde
CHANDLER|Sarkastisk Friends-ven
SPOCK|Vulcan i "Star Trek"
ELMO|Rød Sesame Street-figur
MARIO|Nintendos blikkenslager
ZELDA|"The Legend of ___"
PIKACHU|Gul Pokémon
SIMS|"The ___" (livs-spil)
TETRIS|Spil med faldende klodser
SELFIE|Mobilportræt
EMOJI|😂 f.eks.
SIRI|Apples stemmeassistent
ALEXA|Amazons stemmeassistent
IPHONE|Apples telefon
EMMA|Jane Austen-roman
LUKAS|___ Graham
GILLI|Kunstnernavn for Kian Rosenberg
SØS|___ Fenger
GASOLIN|Kim Larsens band
AQUA|"Barbie Girl"-band
VOLBEAT|Dansk metalband
DRUK|Oscarvindende dansk film (2021)
MATADOR|Lise Nørgaards tv-serie
BAMSE|___s Billedbog
KLUMP|Rasmus ___
PALLE|___ alene i verden
DIRCH|___ Passer
BROEN|Dansk-svensk krimiserie
KARLA|___s kabale


## y2k
ARTO|Dansk 00'er-netværk med gæstebøger
MSN|Messenger med "Nudge"
NUDGE|MSN-rystelse
JUBII|Dansk 90'er-portal
ICQ|"Uh-oh!"-messenger
MYSPACE|Social side, hvor Tom var din første ven
HABBO|___ Hotel (pixel-chat)
NOKIA|3310-producent
SNAKE|Nokia-spil med en voksende slange
SMS|Tekstbesked
TAMAGOTCHI|Digitalt kæledyr på nøglering
FURBY|Snakkende plys-robot fra 1998
GAMEBOY|Nintendos håndholdte konsol
IPOD|"1.000 sange i lommen"
NAPSTER|Gratis musik, ulovligt
WINAMP|"It really whips the llama's ass"
CLIPPY|Office-hjælper formet som en clips
RAZR|Motorolas tynde klaptelefon
JUICY|___ Couture (velour-dragt)
VONDUTCH|Trucker-kasket-mærke
CROCS|Plastiksko med huller
UGGS|Fåreskinds-støvler
CHOKER|Tatovering-halskæde
LIPGLOSS|Klistret læbeglans
BLING|Prangende smykker
EMO|Sidefejende pandehår-subkultur
BRITNEY|"...Baby One More Time"
NSYNC|"Bye Bye Bye"-boyband
BACKSTREET|___ Boys
SPICE|___ Girls
POSH|___ Spice (Victoria)
AVRIL|___ Lavigne ("Complicated")
DESTINYS|___ Child
AGUILERA|Christina ___
NELLY|___ Furtado
TIMBERLAKE|Justin ___
DENIM|Britney & Justins matchende 2001-look
HILTON|Paris ___ ("That's hot")
RICHIE|Nicole ___ (The Simple Life)
LOHAN|Lindsay ___
CLUELESS|"As if!"-film (1995)
CHER|Clueless-heltinde Horowitz
SETH|___ Cohen (The O.C.)
CHRISMUKKAH|The O.C.'s jul og hanukkah i én
XOXO|"___, Gossip Girl"
CARRIE|___ Bradshaw
TITANIC|"I'm the king of the world!"-film
SPARROW|Kaptajn Jack ___
TOMKAT|Tom Cruise + Katie Holmes
BECKS|Posh & ___
BRAD|Jennifers mand (2000–2005)
ASHTON|Demi Moores unge eksmand
NEWLYWEDS|Jessica & Nicks reality-show
POPSTARS|Dansk talentshow (2001)
EYEQ|Band fra "Popstars" (2001)
INFERNAL|"From Paris to Berlin"-band
KLOVN|Frank og Caspers serie (2005)
REJSEHOLDET|Dansk krimiserie (2000)
ROBINSON|___ Ekspeditionen
BIGBROTHER|Reality-hus fra 2001
SPICEWORLD|Spice Girls-film (1997)
MILLENNIUM|___-fest 1999/2000
RINGETONE|Crazy Frog var en
PIXEL|Lille firkant i 00'er-grafik
WEBCAM|Kamera på computeren
CHATROOM|Online snakke-rum
STATUS|MSN-___besked


## reality
VILLA|Love Island-boligen
COUPLE|"___ up" (Love Island)
RECOUPLING|Love Islands store valg-aften
BOMBSHELL|Ny frister i Love Island-villaen
CASAAMOR|Love Islands fristende sidevilla
HIDEAWAY|Love Islands private værelse
MAYA|___ Jama (Love Island-vært)
PARADISE|___ Hotel
LOVEISBLIND|Dating gennem en væg
PODS|"Love Is Blind"-kabiner
TOOHOT|"___ to Handle"
GIFT|"___ ved første blik"
BACHELOR|"The ___" (rose-showet)
ROSE|Bachelorens gave
HOUSEWIVES|"The Real ___"
BRAVO|Housewives-kanalen
ANDY|___ Cohen
KOURTNEY|___ Kardashian
SURVIVOR|"Outwit, outplay, outlast"
FARMEN|Reality på gammeldags gård (Norge og Sverige)
BAGEDYST|"Den store ___"
DRAG|"RuPaul's ___ Race"
SASHAY|"___ away!" (RuPaul)
JERSEY|"___ Shore"
SNOOKI|Jersey Shore-stjerne
OSBOURNES|"The ___" (MTV-familie)
VANDERPUMP|"___ Rules"
SCANDOVAL|Vanderpump-skandalen 2023
XFACTOR|Talentshow (dansk siden 2008)
## astro
VÆDDER|Stjernetegn 21/3–19/4
TYR|Stjernetegn 20/4–20/5|Nordisk krigsgud|!Mistede hånden til Fenrisulven
TVILLING|Stjernetegn 21/5–20/6
KREBS|Stjernetegn 21/6–22/7
LØVE|Stjernetegn 23/7–22/8
JOMFRU|Stjernetegn 23/8–22/9
VÆGT|Stjernetegn 23/9–22/10
SKORPION|Stjernetegn 23/10–21/11
SKYTTE|Stjernetegn 22/11–21/12
STENBUK|Stjernetegn 22/12–19/1
VANDBÆRER|Stjernetegn 20/1–18/2
FISK|Stjernetegn 19/2–20/3
ASCENDANT|Dit "rising sign"
HOROSKOP|Ugens spådom i bladet
MERKUR|___ retrograd (skyd skylden på den)
RETROGRAD|Når planeten går baglæns (tilsyneladende)
TAROT|Kort med Tårnet og Elskende
DYREKREDS|De 12 tegn
ZODIAK|Dyrekredsen
SATURN|___ return (krisen omkring 29)
VENUS|Kærlighedens planet
PLUTO|Dværgplanet siden 2006
ILDTEGN|Vædder, Løve og Skytte
JORDTEGN|Tyr, Jomfru og Stenbuk
LUFTTEGN|Tvilling, Vægt og Vandbærer
VANDTEGN|Krebs, Skorpion og Fisk
COSTAR|Astrologi-app med kryptiske notifikationer
NYMÅNE|Månefase for nye begyndelser
FULDMÅNE|Månefase, hvor alle bliver lidt skøre
## mode
BIRKIN|Hermès-taske opkaldt efter Jane
KELLY|Hermès-taske opkaldt efter Grace
HERMES|Birkin-taskens modehus
BAGUETTE|Fendis ikoniske taske
SPEEDY|Louis Vuittons klassiske taske
JACQUEMUS|Fransk mærke med mini-tasker
GANNI|Københavnsk modemærke
BAUM|___ und Pferdgarten
ROTATE|Dansk mærke for festkjoler
STINE|___ Goya
VALENTINO|Modehus med sin egen røde farve
VERSACE|Modehus med Medusa-hovedet
MIUMIU|Pradas lillesøster
CELINE|Fransk modehus (Phoebe Philo)
BALENCIAGA|Modehus bag "Triple S"
SERUM|Koncentrerede hudpleje-dråber
RETINOL|A-vitamin i natcremen
SPF|Solfaktor, kort
HYALURON|___syre (fugt-booster)
PRIMER|Under foundation
CONCEALER|Dækker mørke rander
BRONZER|Solkysset pudder
BLUSH|Rouge på engelsk
HIGHLIGHTER|Glød på kindbenene
MASCARA|Vippefarve
LIPLINER|Konturen om læberne
SKINCARE|Hudpleje-rutine
GUASHA|Massage med flad sten
DYSON|Airwrap-mærke
AIRWRAP|Dysons krøllestav
FENTY|Rihannas skønhedsmærke
GLOSSIER|Mærket bag "Boy Brow"
SEPHORA|Skønhedskæde med sort-hvide striber
MATAS|Dansk skønhedskæde
ORDINARY|"The ___" (billig skincare)
QUIETLUXURY|Logofri rigmandsstil
COQUETTE|Sløjfe-æstetik
BALLETCORE|Ballerinasko-trend
GORPCORE|Vandrejakke som mode
TOTE|Stoftaske
CLUTCH|Lille festtaske
STILETTO|Høj, tynd hæl

## barnetv
KYLLING|Bamses bedste ven
ÆLLING|Bamse, Kylling og ___
KAJ|Grøn frø, Andreas ven
ANDREA|Papegøje, Kajs ven
LOTTE|Anna og ___ (børne-tv)
ANNA|___ og Lotte (børne-tv)
SHOW|Disney ___ (børne-tv)
DISNEYSJOV|Fredagshygge på DR1
HANNAH|___ Montana
MONTANA|Hannah ___
MILEY|Hannah Montanas hemmelige identitet
LIZZIE|___ McGuire
RAVEN|"That's So ___"
ZACK|Hoteltvilling med Cody
CODY|Hoteltvilling med Zack
TROY|___ Bolton (High School Musical)
GABRIELLA|Troys duetpartner i High School Musical
SHARPAY|Lyserød diva i High School Musical
WILDCATS|"We're all in this together"-skolehold
KIM|___ Possible
RUFUS|Kim Possibles nøgne muldvarperotte
PHINEAS|___ og Ferb
PERRY|___ næbdyret (Agent P)
JONAS|___ Brothers
CAMPROCK|Jonas Brothers-film med Demi Lovato
DEXTER|___s Laboratorium
DEEDEE|Dexters irriterende søster
POWERPUFF|___ Pigerne
JOHNNY|___ Bravo
COURAGE|"___ the Cowardly Dog"
SCOOBY|___-Doo
BEN|___ 10
TOM|___ og Jerry
JERRY|Tom og ___
PINGU|Lerpingvin, der siger "Noot noot"
TELETUBBIES|Tinky Winky, Dipsy, Laa-Laa og Po
DIGIMON|Digitale monstre
SAILOR|___ Moon
HUGO|Trolden fra TV2's telefonspil
PYRUS|Nisse i julekalenderen (2000)
JOSEFINE|Jesus & ___ (julekalender 2003)
ABSALONS|"___ hemmelighed" (julekalender 2006)
NISSEBANDEN|Klassisk dansk julekalender|!___ i Grønland (1989)
MUMI|___troldene
SABELTAND|Kaptajn ___
FINDUS|Peddersens kat
SESAMGADE|Hjem for Elmo og Big Bird
HAKKEBAKKE|Dyrene i ___skoven
RAMASJANG|DR's børnekanal (fra 2009)
BARBAPAPA|Lyserød form-skifter

## hovedstader
WIEN|Østrigs hovedstad, kaffehusenes by
PRAG|Tjekkiets hovedstad
BUDAPEST|Ungarns hovedstad ved Donau
WARSZAWA|Polens hovedstad
BRUXELLES|Belgiens hovedstad og EU's hjerte
AMSTERDAM|Hollands hovedstad med grachter
BERN|Schweiz' hovedstad (ikke Zürich!)
MADRID|Spaniens hovedstad
DUBLIN|Irlands hovedstad
TALLINN|Estlands hovedstad
RIGA|Letlands hovedstad
VILNIUS|Litauens hovedstad
KYIV|Ukraines hovedstad
MOSKVA|Ruslands hovedstad
ANKARA|Tyrkiets hovedstad (ikke Istanbul!)
VALLETTA|Maltas hovedstad
LUXEMBOURG|Hovedstad med samme navn som landet
LJUBLJANA|Slovenias hovedstad
ZAGREB|Kroatiens hovedstad
BEOGRAD|Serbiens hovedstad
SOFIA|Bulgariens hovedstad og et pigenavn
BUKAREST|Rumæniens hovedstad
KAIRO|Egyptens hovedstad
NAIROBI|Kenyas hovedstad
RABAT|Marokkos hovedstad (ikke Casablanca!)
TUNIS|Tunesiens hovedstad
ACCRA|Ghanas hovedstad
DAKAR|Senegals hovedstad
WELLINGTON|New Zealands hovedstad
OTTAWA|Canadas hovedstad (ikke Toronto!)
HAVANNA|Cubas hovedstad
LIMA|Perus hovedstad|!Hovedstad og bønnesort
BOGOTA|Colombias hovedstad
QUITO|Ecuadors hovedstad
SANTIAGO|Chiles hovedstad
BUENOSAIRES|Argentinas hovedstad
BRASILIA|Brasiliens hovedstad (ikke Rio!)
CARACAS|Venezuelas hovedstad
BEIJING|Kinas hovedstad
SEOUL|Sydkoreas hovedstad (K-popens by)
HANOI|Vietnams hovedstad
MANILA|Filippinernes hovedstad
NEWDELHI|Indiens hovedstad
KATHMANDU|Nepals hovedstad
DOHA|Qatars hovedstad
TEHERAN|Irans hovedstad
BAGDAD|Iraks hovedstad
AMMAN|Jordans hovedstad
BEIRUT|Libanons hovedstad

## etymologi
TIRSDAG|Tyrs dag
MANDAG|Månens dag
SØNDAG|Solens dag
ALKOHOL|Fra arabisk al-kuhl (øjensminke)
SOFA|Fra arabisk suffa (bænk)
MAGASIN|Fra arabisk makhazin (lagre)
ATLAS|Titanen, der bar himlen
KAMÆLEON|Græsk for "jordløve"
FLODHEST|Græsk hippopotamos, oversat
ANANAS|Fra tupi-sprogets nanas
CHOKOLADE|Fra aztekisk xocolatl
AVOCADO|Fra aztekisk ahuacatl (testikel)
KETCHUP|Oprindeligt en asiatisk fiskesovs
APPELSIN|"Æblet fra Kina"
KARTOFFEL|Fra italiensk for trøffel
PAPIR|Fra papyrus
BIBEL|Fra papyrus-byen Byblos
MUSEUM|Musernes tempel
AKADEMI|Fra Platons skole i Akademos' have
HELIKOPTER|Græsk for "spiral-vinge"
TELEFON|Græsk for "fjern-lyd"
FOTOGRAFI|Græsk for "lys-skrift"
DINOSAUR|Græsk for "frygtelig øgle"
DEMOKRATI|Græsk for "folkestyre"
NOSTALGI|Græsk for "hjemve-smerte"
IDIOT|Græsk for "privatperson"
SARKASME|Græsk for "at rive kødet"
KATASTROFE|Græsk for "omvending"
KIOSK|Fra tyrkisk for havepavillon
JOGHURT|Tyrkisk lån i køleskabet
TULIPAN|Fra tyrkisk for turban
PYJAMAS|Persisk for "ben-tøj"
PARADIS|Persisk for "indhegnet have"
SKAK|Fra persisk shah (konge)
KARAOKE|Japansk for "tomt orkester"
TSUNAMI|Japansk for "havnebølge"
SAUNA|Finlands gave til verdens ordforråd
OMBUDSMAND|Nordisk ord, som verden har lånt
LEGO|Byggeklodser fra Billund
SKÅL|Fra norrønt skál (drikkeskål)
BLOG|Forkortelse af "weblog"
PODCAST|iPod + broadcast
SPAM|Monty Python-sketch om dåsekød
GOOGLE|Fra tallet googol (1 og 100 nuller)
WIKI|Hawaiiansk for "hurtig"
BOYKOT|Efter den irske kaptajn Boycott
SANDWICH|Efter jarlen af Sandwich
SILHUET|Efter den franske minister Silhouette
NIKOTIN|Efter diplomaten Jean Nicot
SADISME|Efter markis de Sade
MARATON|Fra slaget og løbet ved Marathon
JEANS|Fra bomuldsstof fra Genova
DENIM|Fra "de Nîmes"
BIKINI|Opkaldt efter en atol i Stillehavet
TAXA|Fra taksameter
GURU|Sanskrit for "lærer"
KARMA|Sanskrit for "handling"
JUNGLE|Fra hindi jangal
SHAMPOO|Fra hindi for "at massere"
## danskpop
TOBIAS RAHIM|"Stavanger"-sanger
RAHIM|Tobias ___
CHRISTOPHER|"Bad"-sanger (dansk)
LUKAS GRAHAM|"7 Years"-band
EMMELIE|___ de Forest (Eurovision 2013)
RASMUS SEEBACH|"Natteravn"-sanger
SEEBACH|Rasmus ___
KIM LARSEN|"Om lidt bli'r her stille"-sanger
SUSPEKT|Dansk rapgruppe med Bai-D
MEW|"Comforting Sounds"-band
BURHAN|___ G
NIK OG JAY|"Lækker"-duo
SANNE|___ Salomonsen
SALOMONSEN|Sanne ___
THOMAS HELMIG|"Stupid Man"-sanger
DIZZY|___ Mizz Lizzy
SMUKFEST|Festival i Skanderborg
GRAND PRIX|Dansk Melodi ___
## braetspil
MONOPOLY|Matador på engelsk
LUDO|Spil med fire farver og terning
SKAKMAT|Kongen er fanget
TERNING|Har seks sider
UNO|Kortspil, hvor man råber navnet
KABALE|Kortspil for én
YATZY|Fem terninger og fuldt hus
BINGO|"Plade!"
TRIVIAL PURSUIT|Quiz-spil med ostestykker
SCRABBLE|Ordspil med bogstavbrikker
TWISTER|Spil på en plettet måtte
JENGA|Klodstårn, der vælter
CLUEDO|Hvem dræbte, hvor og med hvad?
ALIAS|Forklar ordet uden at sige det
PICTIONARY|Tegn ordet
STRATEGO|Spil med spejdere og bomber
POKER|Fuldt hus og royal flush
BANKO|Dansk bingo
PUSLESPIL|Mange brikker, ét billede
SETTLERS|___ of Catan
CATAN|Settlers of ___
## fastfood
BURGER|Big Mac f.eks.
POMMES|___ frites
SHAWARMA|Pita fra grillbaren
KEBAB|Grillmad på spyd
HOTDOG|Pølse i brød (eng.)
RØD PØLSE|Klassiker fra pølsevognen
REMOULADE|Gul sauce til pølser
SUNSET|___ Boulevard (dansk burgerkæde)
NUGGETS|Kyllingestykker
MILKSHAKE|Rystet mælkedrik
SODAVAND|Brus
COLA|Brun brus
HARIBO|Matador Mix-producent
MATADOR MIX|Haribos slikblanding
GUMMIBAMSER|Bløde bamser i posen
SKUMBANAN|Gul og skummende slik
STJERNESKUD|Dansk ret med fisk og rejer
PEBERNØD|Lille julekage (fra pebernødder)
CHIPS|Sprøde kartoffelskiver
SLIKPOSE|Fredagsslik i ___
FREDAGSSLIK|Weekendens søde start
NACHOS|Majschips med ost
DURUM|Rullekebab
WOK|Asiatisk stegepande
PANDEKAGE|Tynd og sød på panden
ISVAFFEL|Sprød kegle til is
SOFTICE|Is fra maskine
## jul
JULEMAND|Ho ho ho-mand|Kører i kane fra Grønland|!Coca-Colas reklamestjerne fra 1931
RISALAMANDE|Dessert med kirsebærsauce|!Fransk-klingende ret, der slet ikke er fransk
MANDELGAVE|Præmie for den hele mandel|!Gaven, der kræver tålmodig spisning
RISENGRØD|Nissens livret|!Får en klat smør i midten
GLØGG|Varm, krydret juledrik|!Rosiner og mandler i glasset
ÆBLESKIVER|Kugler fra pandens huller|!Uden æbler, trods navnet
BRUNKAGER|Tynde julesmåkager med sirup og mandler
PEBERNØDDER|Små krydrede julekugler|!Hverken peber eller nødder i
VANILJEKRANSE|Ringformede julesmåkager
KLEJNER|Snoede, friturestegte julekager
JULETRÆ|Pyntes med kugler og stjerne|Der danses rundt om det|!Nordmannsgran i stuen
NORDMANN|Populær juletræsgran|!___sgran
KRÆMMERHUS|Kegleformet julepynt|!Fyldes med godter på træet
PAKKELEG|Julespil med terninger og gaver
KANE|Julemandens køretøj
RENSDYR|Trækker kanen
RUDOLF|Rensdyr med rød tud
GRINCH|Grøn julehader|!Dr. Seuss' julehader
SCROOGE|Dickens' gnier i "Et juleeventyr"
ANDESTEG|Juleaftenens fugl på bordet
FLÆSKESTEG|Med sprød svær
RØDKÅL|Lilla tilbehør til anden
JULEFROKOST|Snaps, sild og pinlige taler|!Firmafest med sild
JULEBRYG|Øl, der kommer på J-dag|!Tuborgs nisser kører den ud
MISTELTEN|Kys under den
ADVENT|De fire søndage før jul|!___skrans
LUCIA|13. december-optog|!Hun går med lys i håret
SNEMAND|Har gulerodsnæse|!"Walking in the Air"-tegnefilm (1982): ___en
KÆLK|Til bakke-ræs i sne
ISTAP|Hænger fra tagrenden
SALME|"Et barn er født i Betlehem", f.eks.
BETLEHEM|Jesu fødeby
KRYBBE|Jesusbarnets seng
HYRDER|Fik besøg af englen på marken
MYRRA|Guld, røgelse og ___|!De vise mænds tredje gave
JOSEF|Marias mand i julefortællingen
MARIAH|___ Carey, juledronning|!"All I Want for Christmas Is You"-sangerinde
WHAM|"Last Christmas"-duo|!George Michaels 80'er-duo
LAST CHRISTMAS|Wham!-hit fra 1984
ALENE HJEMME|Julefilm med Macaulay Culkin
KEVIN|Glemt hjemme i julen|!"Keep the change, ya filthy animal"-dreng
NØDDEBO|___ Præstegård (julefilm 1974)
JULEKALENDER|24 afsnit i december
GRØNLAND|Julemandens adresse (dansk version)
NORDPOLEN|Julemandens adresse (amerikansk version)
PYNT|Kugler og glimmer
ØNSKESEDDEL|Liste til julemanden
JULEAFTEN|24. december
NØDDEKNÆKKEREN|Tjajkovskij-ballet
MARCIPAN|Mandelgavens klassiske gris er lavet af det
KONFEKT|Hjemmelavet julegodt
JULESWEATER|Grim strik med rensdyr
BUBLÉ|Michael ___, der vender tilbage hver december
SANTA|"___ Baby" (Eartha Kitt)|!"___ Tell Me" (Ariana Grande)
TIDSREJSEN|DR-julekalender om en rejse tilbage i tiden (2014)
JESUS|___ & Josefine (TV 2-julekalender, 2003)|Barnet i krybben
MORTENSEN|Brødrene ___s Jul (julekalender, 1998)
VALHAL|Jul i ___ (julekalender)|!Odins hal for faldne krigere
GAMMELBY|Jul i ___ (DR-julekalender, 1979)
HUGH GRANT|Dansende premierminister i "Love Actually"
SKILTE|"To me, you are perfect" stod på dem (Love Actually)
DIE HARD|Bruce Willis-film, der (måske) er en julefilm
HOLIDAY|The ___ (Cameron Diaz og Kate Winslet bytter hus)
BUDDY|Will Ferrells nisse i "Elf"
JACK|___ Skellington ("The Nightmare Before Christmas")
KLAUS|Netflix-tegnefilm om postbuddet og julemanden (2019)
ASKEPOT|Tre nødder til ___
NØDDER|Tre ___ til Askepot
DISNEY|___s juleshow kl. 16 juleaften
FERDINAND|Tyren, der hellere vil dufte til blomster (juleaftens Disney-show)
MACAULAY|___ Culkin ("Alene hjemme")
MARV|Harrys makker i "Alene hjemme"
TURBO MAN|Actionfigur, Arnold jagter i "Jingle All the Way"
POLAREKSPRESSEN|Juletog med Tom Hanks (2004)
NISSE|Rødhuet loftsboer|Får risengrød på loftet|!Tomte på svensk
MANDEL|Gemt i risalamanden|!Den hele er guld værd juleaften
KANEL|Drysses på risengrøden|Krydderi i gløgg
STJERNE|Sidder i toppen af juletræet|!Viste de vise mænd vej
ENGEL|Julepynt med vinger|!Gabriel, for eksempel
ELF|Will Ferrell-julefilm (2003)
PYRUS|Nisse fra flere julekalendere
HYGGE|Julestemning på dansk|Gløgg, lys og tæpper
GLIMMER|Sølvtråde på juletræet
NSYNC|"Merry Christmas, Happy Holidays"-boyband (1998)
SNE|Hvid jul kræver den|!Falder stille juleaften (hvis vi er heldige)
HO|___ ho ho!|Julemands-grin
LYS|Tændes i kalenderen|Kalender___|!Levende ___ på juletræet
JUL|Glædelig ___!|December-fest
GRAN|Juletræets art|!Nordmanns___
GAVE|Ligger under juletræet|Pakke
KUGLE|Glaspynt på juletræet
KRANS|Adventens fire lys sidder i den|Hænger på hoveddøren i december
BJÆLDE|Klinger på kanen|!___klang (dansk julesang)
KLOKKE|Kimer juleaften|!Kimer, I ___r
KIRKE|Mange går i den juleaften
FROST|Kold nat, hvide ruder|!Jack ___
ÆBLE|Fyld i juleanden
KAKAO|Varm drik med flødeskum|!Til de små, mens de voksne drikker gløgg
ØNSKE|Står på ønskesedlen
HYRDE|Fik besøg af englen på marken
GULD|De vise mænds første gave|!___, røgelse og myrra
ÆSEL|Bar Maria til Betlehem
OKSE|Stod i stalden ved krybben
`;
