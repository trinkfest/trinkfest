/* Wahrheit oder Pflicht (#gm20): Karten je Stufe – lo = Locker, sc = Spicy, hc = Hardcore; w = Wahrheit, p = Pflicht; [deutsch, englisch].
   Wird von scripts/patch-v210.js in index.html eingebaut (v209js, var QD). */
const QD = {
  lo: {
    w: [
      ['Was war das Peinlichste, das dir in der Schule passiert ist?', 'What was the most embarrassing thing that happened to you at school?'],
      ['Wen aus dieser Runde würdest du auf eine einsame Insel mitnehmen?', 'Who from this group would you take to a desert island?'],
      ['Was ist das Kindischste, das du heute noch machst?', 'What is the most childish thing you still do?'],
      ['Was war deine schlimmste Frisur?', 'What was your worst haircut?'],
      ['Was ist die größte Lüge, die du deinen Eltern erzählt hast?', 'What is the biggest lie you told your parents?'],
      ['Bei welchem Film hast du zuletzt geweint?', 'Which movie made you cry most recently?'],
      ['Welcher Song ist dein heimlicher Lieblingssong, für den du dich schämst?', 'What is your guilty-pleasure song?'],
      ['Wer hier hat den schlechtesten Musikgeschmack?', 'Who here has the worst taste in music?'],
      ['Was kaufst du dir als Erstes, wenn du eine Million Euro gewinnst?', 'What is the first thing you buy if you win a million?'],
      ['Wen aus der Runde kennst du am wenigsten – und was willst du über ihn oder sie wissen?', 'Who here do you know the least – and what do you want to know about them?'],
      ['Was ist das Seltsamste, das du je gegessen hast?', 'What is the weirdest thing you have ever eaten?'],
      ['Was war dein peinlichster Moment beim Feiern?', 'What was your most embarrassing moment at a party?'],
      ['Wovor hast du heimlich Angst?', 'What are you secretly afraid of?'],
      ['Wer aus der Runde wird am ehesten berühmt – und wofür?', 'Who here is most likely to become famous – and for what?'],
      ['Wofür hast du das dümmste Geld deines Lebens ausgegeben?', 'What is the dumbest thing you have ever spent money on?'],
      ['Wie viele Stunden Bildschirmzeit hattest du gestern? Zeig es!', 'How many hours of screen time did you have yesterday? Show it!']
    ],
    p: [
      ['Mach 10 Sekunden lang deine beste Tier-Imitation.', 'Do your best animal impression for 10 seconds.'],
      ['Sprich bis zu deinem nächsten Zug nur mit Akzent.', 'Speak only with an accent until your next turn.'],
      ['Lass die Person links von dir deine Haare stylen.', 'Let the person on your left style your hair.'],
      ['Sing den Refrain eines Songs, den die Runde aussucht.', 'Sing the chorus of a song the group picks.'],
      ['Mach 15 Kniebeugen.', 'Do 15 squats.'],
      ['Zeig allen das letzte Foto in deiner Galerie.', 'Show everyone the last photo in your gallery.'],
      ['Tanz 20 Sekunden lang ohne Musik.', 'Dance for 20 seconds without music.'],
      ['Mach ein Selfie mit deiner hässlichsten Grimasse und zeig es allen.', 'Take a selfie with your ugliest face and show everyone.'],
      ['Mach jedem in der Runde ein ehrliches Kompliment.', 'Give everyone in the group an honest compliment.'],
      ['Versuch 30 Sekunden lang nicht zu lachen – die Runde darf alles versuchen.', 'Try not to laugh for 30 seconds – the group may try anything.'],
      ['Erzähl wie ein Nachrichtensprecher, was heute passiert ist.', 'Report what happened today like a news anchor.'],
      ['Trink deinen nächsten Schluck ohne Hände.', 'Take your next sip without using your hands.'],
      ['Lass dir von der Runde einen Spitznamen für heute Abend geben.', 'Let the group give you a nickname for tonight.'],
      ['Mach 20 Sekunden Werbung für das Getränk in deiner Hand.', 'Do a 20-second commercial for the drink in your hand.'],
      ['Steh 30 Sekunden lang auf einem Bein.', 'Stand on one leg for 30 seconds.'],
      ['Erzähl einen Witz. Lacht keiner, erzählst du noch einen.', 'Tell a joke. If nobody laughs, tell another one.']
    ]
  },
  sc: {
    w: [
      ['Wer aus dieser Runde ist am attraktivsten?', 'Who in this group is the most attractive?'],
      ['Wann hattest du deinen letzten Kuss – und mit wem?', 'When was your last kiss – and with whom?'],
      ['Was war dein schlimmstes Date?', 'What was your worst date?'],
      ['Hattest du schon mal einen Crush auf jemanden hier?', 'Have you ever had a crush on someone here?'],
      ['Was ist dein größter Turn-off?', 'What is your biggest turn-off?'],
      ['Was ist die peinlichste Nachricht, die du je an einen Crush geschickt hast?', 'What is the most embarrassing text you ever sent a crush?'],
      ['Hast du schon mal jemanden geghostet? Warum?', 'Have you ever ghosted someone? Why?'],
      ['Mit wem aus der Runde würdest du am ehesten auf ein Date gehen?', 'Who here would you most likely go on a date with?'],
      ['Was war der schlimmste Kuss deines Lebens?', 'What was the worst kiss of your life?'],
      ['Was findest du an dir selbst am heißesten?', 'What do you find hottest about yourself?'],
      ['Hast du schon mal mit dem Partner von jemand anderem geflirtet?', 'Have you ever flirted with someone else’s partner?'],
      ['Welche Dating-App hast du – und wie viele Matches gerade?', 'Which dating app do you use – and how many matches right now?'],
      ['Was ist das Verrückteste, das du für einen Crush getan hast?', 'What is the craziest thing you have done for a crush?'],
      ['Wie viele Leute hast du schon geküsst – ungefähr?', 'How many people have you kissed – roughly?'],
      ['Würdest du den Ex von jemandem hier daten?', 'Would you date the ex of someone here?'],
      ['Was war deine längste Zeit ohne Kuss?', 'What is the longest you have gone without a kiss?']
    ],
    p: [
      ['Küss die Person rechts von dir auf die Wange.', 'Kiss the person on your right on the cheek.'],
      ['Zeig allen deine letzte Nachricht mit deinem Ex.', 'Show everyone your last text with your ex.'],
      ['Flirte 30 Sekunden lang mit der Person gegenüber.', 'Flirt with the person across from you for 30 seconds.'],
      ['Schick deinem Crush ein 😏 – ohne Erklärung.', 'Send your crush a 😏 – no explanation.'],
      ['Gib der Person links von dir eine 20-Sekunden-Schultermassage.', 'Give the person on your left a 20-second shoulder massage.'],
      ['Probier deinen besten Anmachspruch an einer Person deiner Wahl.', 'Try your best pickup line on someone of your choice.'],
      ['Zeig allen das letzte Selfie, das du gemacht hast.', 'Show everyone the last selfie you took.'],
      ['Setz dich bis zu deinem nächsten Zug auf den Schoß der Person links von dir.', 'Sit on the lap of the person on your left until your next turn.'],
      ['Zeig der Runde deinen Instagram-Suchverlauf.', 'Show the group your Instagram search history.'],
      ['Sag jedem hier, was du an ihm oder ihr attraktiv findest.', 'Tell everyone here what you find attractive about them.'],
      ['Tanz 20 Sekunden lang sexy für die Runde.', 'Dance sexy for the group for 20 seconds.'],
      ['Halte 1 Minute lang Händchen mit einer Person deiner Wahl.', 'Hold hands with someone of your choice for 1 minute.'],
      ['Lies die letzte Nachricht vor, die du bekommen hast.', 'Read out the last message you received.'],
      ['Flüstere der Person links von dir etwas Freches ins Ohr.', 'Whisper something cheeky into the ear of the person on your left.'],
      ['Zeig deine letzten 5 Google-Suchen.', 'Show your last 5 Google searches.'],
      ['Mach mit einer Person deiner Wahl ein Pärchen-Selfie.', 'Take a couple selfie with someone of your choice.']
    ]
  },
  hc: {
    w: [
      ['Was ist das Schlimmste, das du je getan hast, ohne erwischt zu werden?', 'What is the worst thing you have done without getting caught?'],
      ['Bist du schon mal fremdgegangen?', 'Have you ever cheated on someone?'],
      ['Mit wem aus der Runde würdest du eine Nacht verbringen?', 'Who here would you spend a night with?'],
      ['Was ist deine wildeste Fantasie, die du dich nie zu sagen getraut hast?', 'What is your wildest fantasy you never dared to say?'],
      ['Was ist der verrückteste Ort, an dem du schon Sex hattest?', 'What is the craziest place you have had sex?'],
      ['Hast du schon mal jemanden hier angelogen – wen und worüber?', 'Have you ever lied to someone here – who and about what?'],
      ['Was sollen deine Eltern nie über dich erfahren?', 'What should your parents never find out about you?'],
      ['Wie hoch ist dein Bodycount?', 'What is your body count?'],
      ['Was war dein peinlichster Moment im Bett?', 'What was your most embarrassing moment in bed?'],
      ['Über wen hier hast du schon mal gelästert?', 'Who here have you talked about behind their back?'],
      ['Mit wem hattest du schon was, von dem hier keiner weiß?', 'Who have you hooked up with that nobody here knows about?'],
      ['Welches Geheimnis eines Freundes hast du weitererzählt?', 'Which friend’s secret have you told someone else?'],
      ['Wer aus der Runde nervt dich am meisten – und warum?', 'Who in this group annoys you the most – and why?'],
      ['Was ist das Teuerste, das du kaputt gemacht und verschwiegen hast?', 'What is the most expensive thing you broke and kept quiet about?'],
      ['Was ist das Schlimmste, das du betrunken gemacht hast?', 'What is the worst thing you have done while drunk?'],
      ['Hast du schon mal Nacktbilder verschickt?', 'Have you ever sent nudes?']
    ],
    p: [
      ['Lass die Runde 30 Sekunden lang durch deine Galerie scrollen.', 'Let the group scroll through your gallery for 30 seconds.'],
      ['Ruf die letzte Person in deiner Anrufliste an und sag: „Ich vermisse dich.“', 'Call the last person in your call log and say: “I miss you.”'],
      ['Ruf deine oder deinen Ex an und sag: „Ich vermisse dich.“', 'Call your ex and say: “I miss you.”'],
      ['Lass die Person rechts von dir eine Story auf deinem Instagram posten.', 'Let the person on your right post a story on your Instagram.'],
      ['Küss eine Person deiner Wahl.', 'Kiss someone of your choice.'],
      ['Schreib deinem Ex „Ich denk an dich“ und zeig die Antwort.', 'Text your ex “I’m thinking about you” and show the reply.'],
      ['Zieh ein Kleidungsstück aus – bis das Spiel vorbei ist.', 'Take off one piece of clothing – until the game is over.'],
      ['Die Runde schreibt eine Nachricht an jemanden aus deinen Kontakten – du schickst sie ab.', 'The group writes a message to someone in your contacts – you send it.'],
      ['Tausch ein Kleidungsstück mit der Person links von dir.', 'Swap one piece of clothing with the person on your left.'],
      ['Lies deinen letzten Chat mit deinem Crush laut vor.', 'Read your last chat with your crush out loud.'],
      ['Gib einer Person deiner Wahl einen 20-Sekunden-Lapdance.', 'Give someone of your choice a 20-second lap dance.'],
      ['Die Runde sucht dein Profilbild für die nächsten 24 Stunden aus.', 'The group picks your profile picture for the next 24 hours.'],
      ['Zeig deinen Browserverlauf der letzten Woche.', 'Show your browser history from the past week.'],
      ['Ruf deine Mutter an und sag ihr, dass du verliebt bist.', 'Call your mum and tell her you are in love.'],
      ['Like das älteste Foto auf dem Instagram deines Ex.', 'Like the oldest photo on your ex’s Instagram.'],
      ['Lass dir von der Runde mit einem Stift etwas ins Gesicht malen.', 'Let the group draw something on your face with a pen.'],
      ['Sing einer Person deiner Wahl auf Knien ein Liebeslied.', 'Sing a love song on your knees to someone of your choice.']
    ]
  }
};

module.exports = QD;
