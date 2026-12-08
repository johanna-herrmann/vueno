import { ref } from 'vue'

export type Locale = 'de' | 'en'

const translations: Record<string, string> = {
  'Sprache wechseln': 'Switch language',
  'Privates Projekt von Johanna Herrmann. Nicht mit dem Original UNO oder dessen Rechteinhaber Mattel verbunden.': 'Private project by Johanna Herrmann. Not affiliated with the original UNO game or its rights holder, Mattel.',
  'Das Backend ist leider derzeit nicht erreichbar.': 'The backend is currently unavailable.',
  'Bitte versuche es später wieder.': 'Please try again later.',
  'Verbindung zum Backend nicht verfügbar': 'Backend connection unavailable',
  'Es hat noch niemand etwas geschrieben.': 'No one has written anything yet.',
  'Du kannst gerne den Anfang machen.': 'Feel free to start the conversation.',
  'Nachricht': 'Message',
  'OK': 'OK',
  'Abbrechen': 'Cancel',
  'Sprache': 'Language',
  'Hausregeln': 'House Rules',
  '+2/+4 stapeln': 'Stack +2/+4 cards',
  'Zieh-Strafen aus +2 und +4 addieren sich.': 'Draw penalties from +2 and +4 cards are added together.',
  '7-0-Regel': '7-0 rule',
  'Eine 7 tauscht Hände; eine 0 rotiert alle Hände.': 'A 7 swaps hands; a 0 rotates all hands.',
  'Aktionskarte zum Start': 'Action card to start',
  'Die erste offene Karte darf eine Aktionskarte sein und wirkt sofort.': 'The first face-up card may be an action card, and its effect applies immediately.',
  'Aktuelle Spieler': 'Current players',
  'Spiel verlassen': 'Leave game',
  'Bot entfernen': 'Remove bot',
  'Spieler entfernen': 'Remove player',
  'Spieler hinzufügen': 'Add players',
  'Freunde einladen:': 'Invite friends:',
  'QR-Code anzeigen': 'Show QR code',
  'QR-Code scannen': 'Scan QR code',
  'Adresse teilen': 'Share link',
  'Adresse kopieren': 'Copy link',
  'ausblenden': 'Hide',
  'Alternativ kannst du einen computergesteuerten Gegner hinzufügen:': 'Alternatively, you can add a computer-controlled opponent:',
  'Name (optional)': 'Name (optional)',
  'Hinzufügen': 'Add',
  'Die maximale Spieleranzahl (8) wurde erreicht.': 'The maximum number of players (8) has been reached.',
  'Es können keine weiteren Spieler teilnehmen.': 'No more players can join.',
  'Runde starten': 'Start round',
  'Es werden mindestens 2 Spieler benötigt.': 'At least 2 players are required.',
  'Gerät wechseln': 'Switch device',
  'Wähle einen Spieler, mit dem du deine Hand tauschen möchtest:': 'Choose a player to swap hands with:',
  'Gezogene Karte legen': 'Play drawn card',
  'Weiter ohne zu legen': 'Continue without playing',
  'Runde beenden': 'End round',
  'Spiele das beliebte Kartenspiel UNO online am PC oder Smartphone.': 'Play the popular UNO card game online on your computer or smartphone.',
  'Du kannst mit Freunden spielen oder aber auch alleine gegen computergesteuerte Gegner.': 'Play with friends or on your own against computer-controlled opponents.',
  "Mach' mit beim beliebten Kartenspiel UNO.": 'Join in the popular UNO card game.',
  'Du wurdest eingeladen, mitzuspielen. Viel Spaß!': 'You have been invited to play. Have fun!',
  'Um zu spielen brauchst du eine Einladung zum Mitspielen oder einen Token zur Berechtigung, ein neues Uno-Spiels zu erstellen.': 'To play, you need an invitation or a token that lets you create a new UNO game.',
  'Erstelle ein neues Uno-Spiel oder erhalte eine Einladung zum Mitspielen.': 'Create a new UNO game or get an invitation to join one.',
  'Uno-Spiel erstellen': 'Create UNO game',
  '(Berechtigungstoken erforderlich)': '(Authorization token required)',
  '(Für Tokens, und Einladungen)': '(For tokens and invitations)',
  '(Für Einladungen)': '(For invitations)',
  '(Bestehendes Spiel hierhin wechseln)': '(Move an existing game to this device)',
  'Jetzt mitspielen': 'Join now',
  'Jetzt loslegen': 'Start now',
  'Die maximale Spieleranzahl (8) wurde erreicht. Es können leider keine weiteren Spieler teilnehmen.': 'The maximum number of players (8) has been reached. Unfortunately, no more players can join.',
  'Das Spiel wurde bereits gestartet.': 'The game has already started.',
  'Eigenes Spiel starten': 'Start your own game',
  'Bedienungs- und Spielanleitung': 'Game instructions (German)',
  'Wie möchtest du wechseln?': 'How would you like to switch?',
  'QR-Code anzeigen / Adresse kopieren': 'Show QR code / copy link',
  'Scanne den QR-Code oder kopiere die Adresse, um den Wechsel durchzuführen.': 'Scan the QR code or copy the link to switch devices.',
  'Scanne den QR-Code, um den Wechsel durchzuführen.': 'Scan the QR code to switch devices.',
  'Herzlichen Glückwunsch,': 'Congratulations,',
  'Du hast gewonnen!': 'You won!',
  'hat gewonnen!': 'won!',
  'Fehler: Ungültiger Token': 'Error: Invalid token',
  'Fehler: Token konnte nicht validiert werden, wegen eines Datei-Lesefehlers im Backend. Versuche es später erneut und/oder teile mir diesen Fehler mit.': 'Error: The token could not be validated because the backend could not read its file. Please try again later or report this error.',
  'Du hast zu früh „Uno“ gesagt.': 'You called UNO too early.',
  'Du hast vergessen „Uno“ zu sagen.': 'You forgot to call UNO.',
  'Bist du sicher, dass das laufende Spiel beendet werden soll? Die anderen müssen diesen Wunsch ebenfalls äußern.': 'Are you sure you want to end the current round? The other players must also request this.',
  'Hier ist bereits ein Spiel. Wechsel kann nicht erfolgen.': 'A game is already open on this device. The switch cannot continue.',
  'Hier ist kein Spiel. Wechsel kann nicht erfolgen.': 'There is no game open on this device. The switch cannot continue.',
  'Link wurde kopiert. Rufe die Adresse nun auf dem Ziel-Gerät im Ziel-Browser auf.': 'The link was copied. Open it in a browser on the target device.',
  'Du': 'You',
  '[Entfernter Spieler]': '[Removed player]',
  'Erfolgreich kopiert!': 'Copied successfully!',
  'vueno - Einladung zum mitspielen': 'vueno - Invitation to play',
  'Teilen fehlgeschlagen. Kein Smartphone?': 'Sharing failed. Are you using a smartphone?',
  'Bist du sicher, dass du während des laufenden Spiels den Spielspaß beenden möchtest? Du wirst dadurch in einen Bot umgewandelt.': 'Are you sure you want to leave the game? Your player will become a bot.',
  'Bist du sicher, dass du diesen Spieler entfernen möchtest?': 'Are you sure you want to remove this player?',
  'Der Spieler wird zum Bot, wenn er dies nicht innerhalb 10 Sekunden abbricht. Danach kannst du den Spieler (Bot) entfernen.': 'This player will become a bot unless they cancel within 10 seconds. You can then remove the player (bot).',
  'Der Prozess wurde efolgreich abgebrochen.': 'The process was cancelled.',
  'Bitte mache nun deinen Spielzug.': 'It is now your turn.',
  'Spieler {number}': 'Player {number}',
  'Der ehemalige Spieler {number}': 'Former player {number}',
  'Es geht los': 'The game is starting',
  '{name} macht mit': '{name} joined',
  '{name} schreibt: {content}': '{name} writes: {content}',
  '{name} ist gegangen oder wurde entfernt': '{name} left or was removed',
  '{name} hat das Spiel verlassen und wurde zu einem Bot.': '{name} left the game and became a bot.',
  'Uno (Lüge)': 'UNO (false call)',
  "Spiel beendet. Danke für's Spielen": 'Game over. Thanks for playing!',
  '{name} hat angefragt, diese Runde zu beenden.': '{name} requested to end the round.',
  '{name} hat die Anfrage zurück genommen, diese Runde zu beenden.': '{name} withdrew the request to end the round.',
  'Jemand möchte dich aus dem Spiel entfernen. Ist das für dich ok? Du hast 10 Sekunden Zeit, diesen Vorgang abzubrechen.': 'Someone wants to remove you from the game. Is that OK? You have 10 seconds to cancel.',
  'Der Spieler hat den Prozess abgebrochen.': 'The player cancelled the process.',
  'Du bist dran, {name}': "It's your turn, {name}.",
  '{name} ist dran': "It's {name}'s turn.",
}

function readLocale(): Locale {
  try {
    return localStorage.getItem('vueno-language') === 'en' ? 'en' : 'de'
  } catch {
    return 'de'
  }
}

export const locale = ref<Locale>(readLocale())

export function setLocale(next: Locale): void {
  locale.value = next
  if (typeof document !== 'undefined') document.documentElement.lang = next
  try {
    localStorage.setItem('vueno-language', next)
  } catch {
    // Keep the selected language for the current page if storage is unavailable.
  }
}

if (typeof document !== 'undefined') document.documentElement.lang = locale.value

export function translate(key: string, params: Record<string, string | number> = {}): string {
  let value = locale.value === 'en' ? (translations[key] ?? key) : key
  for (const [name, replacement] of Object.entries(params)) {
    value = value.replaceAll(`{${name}}`, String(replacement))
  }
  return value
}
