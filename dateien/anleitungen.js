// Anleitungen für alle Programme. Die Bilder liegen im Ordner "anleitung" (Name: programm-nummer.jpg).
// Das Rote in den Bildern zeigt, wovon der Text gerade spricht.
const ANLEITUNGEN = {
  solitaer: {
    titel: 'Solitär',
    schritte: [
      { text: '<b>Das Ziel:</b> Alle Karten sollen nach rechts auf die vier Plätze. Jede Farbe für sich, vom Ass bis zum König.' },
      { text: 'Klicke auf eine Karte. Sie legt sich <b>von selbst</b> an den richtigen Platz. In den Reihen liegt immer Rot auf Schwarz oder Schwarz auf Rot, von groß nach klein.' },
      { text: 'Geht nichts mehr? Klicke links auf den <b>Stapel</b>. Dann kommt eine neue Karte.' },
      { text: 'Weißt du nicht weiter? Klicke oben auf <b>Tipp</b>. Dann blinkt die Karte, die du anklicken kannst.' },
      { text: 'Falsch geklickt? <b>Zug zurück</b> nimmt den letzten Zug zurück. <b>Neues Spiel</b> mischt die Karten neu.' }
    ]
  },
  memory: {
    titel: 'Memory',
    schritte: [
      { text: '<b>Das Ziel:</b> Alle Karten liegen verdeckt. Finde immer zwei Karten mit dem gleichen Bild.' },
      { text: 'Klicke auf eine Karte. Sie dreht sich um und zeigt ihr Bild.' },
      { text: 'Klicke auf eine zweite Karte. Sind beide Bilder <b>gleich</b>, hast du ein Paar. Die Karten bleiben offen und werden grün.' },
      { text: 'Sind die Bilder <b>verschieden</b>? Merke dir, wo sie liegen. Beim nächsten Klick drehen sie sich wieder um.' },
      { text: 'Mit <b>Neues Spiel</b> wählst du, wie viele Karten es sein sollen. 12 Karten sind am leichtesten.' }
    ]
  },
  muehle: {
    titel: 'Mühle',
    schritte: [
      { text: 'Du hast die <b>weißen</b> Steine, der Computer die schwarzen. Am Anfang setzt ihr abwechselnd. Klicke auf einen freien Punkt, um einen Stein zu setzen.' },
      { text: 'Drei eigene Steine in einer Reihe sind eine <b>Mühle</b>. Dann darfst du dem Computer einen Stein wegnehmen. Klicke auf einen rot umrandeten schwarzen Stein.' },
      { text: 'Sind alle Steine gesetzt, wird <b>gezogen</b>. Klicke erst auf deinen Stein, dann auf einen grünen Punkt daneben.' },
      { text: 'Links und rechts siehst du, wie viele Steine jeder noch hat. Wer nur noch <b>zwei</b> Steine hat oder nicht mehr ziehen kann, hat verloren.' },
      { text: '<b>Zug zurück</b> nimmt deinen letzten Zug zurück. Bei <b>Neues Spiel</b> wählst du, wie stark der Computer spielt.' }
    ]
  },
  dame: {
    titel: 'Dame',
    schritte: [
      { text: 'Du hast die <b>weißen</b> Steine und ziehst von unten nach oben. Ein Stein zieht immer schräg, ein Feld nach vorn.' },
      { text: 'Klicke auf deinen Stein. Dann klicke auf ein Feld mit einem <b>grünen Punkt</b>. Dorthin zieht der Stein.' },
      { text: 'Steht ein schwarzer Stein schräg vor dir und das Feld dahinter ist frei? Dann <b>musst</b> du ihn überspringen. Er ist dann weg. Die Steine, die schlagen müssen, sind orange umrandet.' },
      { text: 'Kommt dein Stein ganz oben an, wird er eine <b>Dame</b> mit einem D. Die Dame darf beliebig weit ziehen, auch rückwärts.' },
      { text: '<b>Zug zurück</b> nimmt deinen letzten Zug zurück. Bei <b>Neues Spiel</b> wählst du, wie stark der Computer spielt.' }
    ]
  },
  viergewinnt: {
    titel: 'Vier gewinnt',
    schritte: [
      { text: 'Du hast die <b>roten</b> Steine. Klicke auf eine Spalte. Dein Stein fällt dort nach unten.' },
      { text: 'Danach setzt der Computer einen <b>gelben</b> Stein. So geht es immer abwechselnd.' },
      { text: 'Wer zuerst <b>vier Steine in einer Reihe</b> hat, gewinnt. Die Reihe darf waagerecht, senkrecht oder schräg sein.' },
      { text: '<b>Zug zurück</b> nimmt deinen letzten Zug zurück. Bei <b>Neues Spiel</b> wählst du, wie stark der Computer spielt.' }
    ]
  },
  wuerfel: {
    titel: 'Würfelspiel',
    schritte: [
      { text: '<b>Das Ziel:</b> Du hast die roten Figuren. Sie warten unten links in deiner Ecke. Bringe alle vier einmal rund um das Feld bis in dein <b>Ziel</b>. Das sind die vier roten Felder in der Mitte.' },
      { text: 'Bist du dran, klicke links auf <b>Würfeln</b>. Mit einer <b>6</b> kommt eine Figur aus der Ecke auf das Spielfeld. Steht noch keine Figur draußen, darfst du dreimal würfeln.' },
      { text: 'Nach dem Würfeln klicke auf eine Figur mit <b>grünem Rand</b>. Sie zieht so viele Felder, wie der Würfel zeigt. Nach einer 6 darfst du noch einmal würfeln.' },
      { text: 'Landet deine Figur auf einem Feld, auf dem eine fremde Figur steht, ist diese <b>geschlagen</b>. Sie muss zurück in ihre Ecke. Das kann dir auch passieren.' },
      { text: 'Rechts siehst du, wer gerade dran ist und wie viele Figuren schon im Ziel sind. Bei <b>Neues Spiel</b> wählst du, ob du alleine oder zu zweit spielst und wie viele Computer mitmachen.' }
    ]
  },
  kreuzwort: {
    titel: 'Kreuzworträtsel',
    schritte: [
      { text: 'Klicke auf ein Kästchen. Das ganze Wort wird gelb. Oben steht die <b>Frage</b> zu diesem Wort.' },
      { text: 'Tippe die Antwort auf der <b>Tastatur</b>. Die Buchstaben erscheinen in den Kästchen. Mit der Löschtaste nimmst du einen Buchstaben wieder weg.' },
      { text: 'Ist das Wort <b>richtig</b>, wird es grün. Dann klicke auf das nächste Wort.' },
      { text: 'Rechts stehen <b>alle Fragen</b>. Du kannst auch dort auf eine Frage klicken. Die Zahl in Klammern sagt, wie viele Buchstaben das Wort hat.' },
      { text: 'Drei Hilfen: <b>Prüfen</b> zeigt falsche Buchstaben in Rot. <b>Buchstabe zeigen</b> verrät einen Buchstaben. <b>Wort zeigen</b> verrät das ganze Wort.' },
      { text: 'Fertig oder keine Lust mehr auf dieses Rätsel? <b>Neues Rätsel</b> macht ein ganz neues.' }
    ]
  },
  bilder: {
    titel: 'Familienbilder',
    schritte: [
      { text: 'Klicke rechts auf <b>Nächstes Bild</b>. Dann kommt das nächste Foto. Du kannst auch einfach auf das Foto klicken.' },
      { text: 'Mit <b>Voriges Bild</b> gehst du ein Foto zurück. Oben steht, welches Bild du gerade siehst.' }
    ]
  },
  geburtstage: {
    titel: 'Geburtstage',
    schritte: [
      { text: 'Hier stehen die Geburtstage der Familie. Der <b>nächste</b> Geburtstag steht oben links. Danach geht es der Reihe nach weiter.' },
      { text: 'Unter dem Namen steht der <b>Tag</b> und wie lange es noch dauert. Ein gelbes Feld heißt: in den nächsten sieben Tagen. Ein grünes Feld heißt: heute.' }
    ]
  },
  schreiben: {
    titel: 'Schreiben',
    schritte: [
      { text: 'Klicke auf das grüne Feld <b>Neuen Text schreiben</b>. Dann öffnet sich ein leeres Blatt.' },
      { text: 'Schreibe einfach los, mit der <b>Tastatur</b>. Mit der Eingabetaste beginnst du eine neue Zeile.' },
      { text: 'Soll eine Zeile groß und fett sein? Klicke oben auf <b>Überschrift</b>. Für normale Schrift klicke auf <b>Text</b>. Das gilt immer für die Zeile, in der du gerade schreibst.' },
      { text: 'Du musst <b>nicht speichern</b>. Das geht von selbst. Klicke auf <b>Fertig</b>, wenn du aufhören möchtest.' },
      { text: 'Deine Texte findest du hier wieder. Klicke auf einen Text, um ihn zu lesen oder <b>weiterzuschreiben</b>.' },
      { text: '<b>Drucken</b> druckt den Text aus. <b>Löschen</b> wirft ihn weg, vorher wird noch einmal gefragt.' }
    ]
  }
};
