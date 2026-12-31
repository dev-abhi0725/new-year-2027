// Phase 4: Random wishes collection
// Total wishes: 50
// Each gift opening selects one random wish.

(() => {
  "use strict";

  const wishes = [
    `Hey! Before this year begins, I just want to wish you a really beautiful 2027. I hope you get everything you've been working for, meet people who genuinely care about you, and have more reasons to smile than to worry. I don't know what this year has planned for you, but I really hope it's full of happiness, love and good surprises. Take care of yourself, stay happy and never forget that you deserve good things too. Happy New Year! ❤️✨`,

    `Happy New Year! 🥹❤️ I hope this year is a little kinder to you. I hope all those things you've been worrying about slowly work themselves out, and the dreams you've been keeping in your heart finally come true. Please don't be too hard on yourself. You're doing better than you think, even on the days when it doesn't feel like it. I hope you laugh a little louder, smile a little more and find happiness in the smallest moments. Sending you lots of love!`,

    `So, here we are again, another year, another beginning! 😂❤️ I genuinely hope 2027 brings you beautiful memories, unexpected happiness and people who make your life better just by being in it. I hope you get to do all those things you've been planning but somehow keep postponing. And please, don't forget to enjoy life while chasing your dreams. You deserve to have fun too. Have the most amazing year ahead!`,

    `I don't know how your last year went, whether it was amazing, difficult or a little bit of everything, but I'm really glad you made it here. I hope you leave behind whatever hurt you and carry forward only the lessons that made you stronger. May this year bring you peace, genuine love, good health and countless little reasons to be happy. And whenever life gets difficult, remember that bad days don't last forever. Happy New Year! 🫂💗`,

    `I hope you get that one piece of good news you've been waiting for. I hope the plans you've made actually work out, the opportunities you've been looking for finally come your way, and all your hard work gives you something to be proud of. More than anything, I hope you're happy, not just on special occasions but on ordinary random days too. Wishing you a year full of beautiful moments. ❤️`,

    `Hey, just a little reminder as we enter 2027: please take care of yourself. Don't skip meals, don't stay up worrying about things you can't control, and don't forget to give yourself a break sometimes. I hope you spend more time with people you love, do things that make you happy and stop stressing over every little thing. Life is already complicated enough, so I hope this year feels a little easier. Happy New Year! 🥰`,

    `I really hope this is the year you surprise yourself. The year you finally do something you once thought you couldn't, the year you become more confident, and the year you realise how much you're actually capable of. Don't worry if things take time. Just keep going, okay? And when you achieve something big, remember to celebrate it, even if it's just a little victory. I'm wishing you nothing but the best this year! ❤️✨`,

    `Some people make life a little more beautiful just by existing, and I hope you know you're one of those people to someone. I hope 2027 brings you the same love, kindness and happiness that you give to others. May you always have someone to talk to, someone to laugh with and someone who genuinely cares whether you're doing okay. You deserve that kind of love. Happy New Year! 💗`,

    `I hope this year gives you more reasons to laugh until your stomach hurts, more random plans that turn into unforgettable memories, more late-night conversations and more moments when you think, "I'm actually so happy right now." Don't let responsibilities make you forget how beautiful it is to simply enjoy life. Make memories, take pictures and have fun. You only get to live these moments once! 😂❤️`,

    `If 2026 wasn't your year, that's okay. You don't have to carry every disappointment into the new one. Maybe some things didn't happen the way you wanted, maybe you lost people, maybe you made mistakes. But that's life, and you're still growing. I hope 2027 gives you fresh opportunities, better days and a happiness that stays for a long time. Please keep believing in yourself. Happy New Year! 🫶`,

    `May you find someone who listens to your endless stories, laughs at your silly jokes and remembers the little things you tell them. May you have friends who never make you feel like you're asking for too much and people around whom you can be completely yourself. Life feels so much better when you have genuine people beside you. I hope you find and keep those people. Lots of love this New Year! ❤️`,

    `I hope 2027 brings a smile to your parents' faces, peace to your home and good health to everyone you love. I hope you get more opportunities to spend time together, have those random family conversations and create memories you'll always cherish. We often get so busy with life that we forget how precious these simple things are. Wishing you and your family a year full of happiness and blessings. ❤️🏡`,

    `Honestly, I just want you to be happy this year. Not the kind of happiness where you pretend everything is fine, but the kind where you can genuinely smile without having a hundred things running through your mind. I hope you find peace with things you cannot change, courage to change the things you can, and people who make difficult days feel easier. You deserve a beautiful year. 🥹💜`,

    `May this year bring you a little bit of everything you've been dreaming about. A little more money, a little more success, a lot more happiness, some amazing friendships, unforgettable trips and maybe a few unexpected surprises too. 😂 I hope you tick things off your bucket list and do things that make you feel alive. Don't just make plans this year, go out there and live them. Happy 2027! 🎉`,

    `I hope you never feel like you're falling behind just because someone else is moving faster. Everyone has their own journey, and yours deserves just as much appreciation. Take your time, learn new things, make mistakes, start again if you need to, and don't give up on the things that matter to you. I hope you look back at the end of this year and feel genuinely proud of yourself. ❤️`,

    `Sending you a big virtual hug before the year begins! 🫂 I hope all the sadness you've been carrying gets replaced with beautiful moments. I hope you find reasons to smile even on difficult days, and I hope you never feel that you have to face everything alone. Please remember to look after your heart. You matter, your feelings matter, and your happiness matters. Have a lovely New Year! 💗`,

    `May your phone be full of messages from people you love, your camera roll be full of beautiful memories, and your heart be full of happiness. 😂❤️ I hope you travel somewhere new, try something exciting, eat your favourite food without worrying about anything and spend time with people who make you laugh. Basically, I hope 2027 gives you plenty of reasons to say, "What a beautiful year this has been!"`,

    `I hope the person reading this gets everything they've been silently praying for. Maybe it's a new opportunity, a better job, good results, a peaceful mind, a special person or simply a fresh start. Whatever it is, I hope life surprises you in the best possible way. You might not know when things will fall into place, but I hope they do. Happy New Year! ❤️✨`,

    `Let's make one promise this year: let's stop waiting for everything to be perfect before allowing ourselves to be happy. Let's celebrate small achievements, forgive ourselves for mistakes, spend time with people we love and enjoy the little things. We don't know what tomorrow holds, so let's make the most of today. Wishing you a year filled with love, laughter and beautiful memories! 🥂`,

    `I hope you have someone who randomly texts you just to ask how your day went, someone who notices when you're quiet and someone who makes you feel important without you having to ask. And if you already have those people, please appreciate them. Genuine connections are rare, and they're worth holding on to. May 2027 bring more love into your life. 💌`,

    `Here's wishing you a year where things finally start working out. Where the efforts you make actually bring results, where opportunities come at the right time and where you don't have to question yourself so much. I hope you become financially stronger, mentally happier and personally more confident. Keep working towards your dreams, but don't forget to enjoy the journey. Happy New Year! ❤️`,

    `You know what I wish for you? A year with fewer overthinking sessions at 2 AM, fewer unnecessary worries, fewer disappointing people and a lot more peaceful mornings. 😂 I hope you sleep well, eat well, laugh often and find time for yourself. Not everything needs to be figured out immediately. Sometimes it's okay to just breathe and take life as it comes. Have an amazing 2027! 🌙`,

    `I hope you get to experience love in all its beautiful forms this year. The love of family, the loyalty of true friends, the warmth of someone special and most importantly, the ability to love yourself without constantly finding faults. Never settle for people who make you feel like you're difficult to love. You deserve genuine affection, respect and happiness. Sending you lots of love! ❤️`,

    `May this year bring you adventures you didn't plan, friendships you didn't expect and memories you didn't know you needed. I hope you get lost in a new city, discover a beautiful place, have random midnight food plans and laugh over things that aren't even funny. 😂 Life has so many little surprises waiting for us. I hope you experience plenty of them this year!`,

    `I know sometimes life doesn't go according to our plans. We make promises to ourselves, set goals and imagine how everything will turn out, but things happen differently. That's okay. I hope you don't lose hope just because something didn't work out. Maybe there's something better waiting for you. Keep your heart open, keep trying and give yourself another chance. Happy New Year! 💜`,

    `To someone reading this, I hope you always have enough reasons to smile. I hope your favourite people stay close, your dreams keep growing and your days become a little brighter. May you never have to pretend to be someone else just to fit in. Stay the way you are, keep that beautiful heart of yours and don't let the world take away your kindness. Happy 2027! 🥰`,

    `I hope this year you finally take that step you've been thinking about for so long. Apply for that opportunity, start that business, learn that skill, confess those feelings or simply make that change you've been avoiding. You might be scared, and that's normal. But imagine how happy you'll be when you finally try. Don't let another year pass wondering what could have happened. ❤️`,

    `May your biggest problems become smaller, your biggest dreams become closer and your happiest moments become more frequent. I hope you find solutions where you once saw difficulties and hope where you once felt lost. And whenever things get overwhelming, remember that you don't need to solve your entire life in one day. Just take the next step. I'm wishing you a wonderful year ahead! 🌷`,

    `I hope 2027 gives you a reason to dress up, go out, click a hundred pictures and enjoy a day without checking the time. I hope you make plans that actually happen and meet people who make every outing worth remembering. And please, don't forget to take pictures of yourself too. One day, you'll look back at them and smile at the memories. 📸❤️`,

    `Sometimes we forget to tell people how much they mean to us, so here's a little reminder: you are appreciated more than you know. I hope this year surrounds you with people who don't make you question your importance. People who remember you, include you, support you and genuinely want to see you happy. You deserve friendships and relationships that feel like home. Happy New Year! 💗`,

    `I hope you become a little more selfish in the best possible way this year. Choose your peace sometimes. Rest when you're tired. Say no when you don't want to do something. Stop explaining yourself to people who have already decided to misunderstand you. You can care about others without forgetting yourself. I hope 2027 teaches you that your happiness deserves a place too. ❤️`,

    `May every exam you prepare for, every interview you attend, every project you work on and every goal you chase bring you one step closer to the future you want. I hope your efforts pay off and you get to celebrate achievements that once seemed so far away. Keep going, even when progress is slow. I'm rooting for you! 🥹🏆`,

    `I hope your life gets filled with those small, random moments that somehow become your favourite memories. A friend sending you a funny reel, someone saving you the last bite of your favourite food, a random compliment, a beautiful evening walk or a conversation that makes you forget your worries. Happiness doesn't always need a big reason. Sometimes it's just the little things. ❤️`,

    `To my favourite kind of human, I hope 2027 treats you like royalty! 😂 May you get good food, good sleep, good people, good opportunities and absolutely zero unnecessary drama. May your wallet stay full, your skin glow, your hair cooperate and your plans actually work out for once. Most importantly, stay healthy and happy. You deserve all the good things! 👑❤️`,

    `I hope you never stop being excited about the future. Even if the past was difficult, even if things aren't perfect right now, there's still so much life left to experience. There are places you haven't visited, people you haven't met and moments you haven't lived yet. Don't let a few difficult chapters make you forget that your story is still being written. Happy New Year! ✨`,

    `May the coming year bring you closer to the people who genuinely understand you. The ones you can talk to about absolutely anything, share your stupidest jokes with and trust with your happiest and saddest moments. I hope you never have to pretend around them. And I hope you become that kind of person for someone else too. Here's to genuine bonds and beautiful friendships! 🫶`,

    `I hope this year you stop looking at yourself through the eyes of people who never appreciated you. You're allowed to grow, change, make mistakes and have different dreams. You don't need everyone's approval to live a life that makes you happy. Just keep being a good person, stay true to yourself and don't forget how far you've come. Sending you love this New Year! 💜`,

    `May 2027 be full of good morning texts, random calls, unexpected gifts, happy reunions and conversations that go on longer than expected. May you have people who remember the little details and make you feel special without any occasion. I hope your heart gets all the affection it's been giving away. You deserve beautiful things too! 💌`,

    `I hope you get to look back at this year and say, "I'm glad I didn't give up." I'm glad I tried again. I'm glad I met those people. I'm glad I took that chance. I'm glad I finally did something for myself. I hope 2027 becomes one of those years that changes your life in ways you never expected. Keep going, beautiful human! ❤️`,

    `No matter how old we get, I hope we never lose the excitement of a new year. That little happiness of making plans, thinking about the future, wishing people well and believing that something beautiful might happen. I hope you carry that feeling throughout 2027. Stay curious, stay kind, enjoy your life and make memories worth keeping. Happy New Year! 🥂`,

    `I hope you find the courage to walk away from things that keep hurting you, even when letting go isn't easy. You deserve to feel respected, appreciated and comfortable in the relationships you choose to keep. Don't stay somewhere just because it's familiar. Sometimes a new beginning is exactly what your heart needs. May this year bring you the love and peace you deserve. 🫂`,

    `May your family stay healthy, your friends stay close and your home always have a reason to celebrate. I hope you get more moments sitting together, laughing over silly things, sharing meals and making memories that you'll remember even years from now. These moments might seem ordinary today, but they're often the ones we miss the most. Happy New Year! ❤️`,

    `I hope this year brings you closer to your dream life, whatever that looks like for you. Maybe it's travelling the world, building a successful career, finding love, making your family proud or simply living a peaceful life. Whatever your version of happiness is, I hope you get to experience more of it in 2027. Don't stop dreaming! 🌍✨`,

    `If you're reading this while feeling a little lonely, I wish I could send you a proper hug right now. Please remember that one difficult night doesn't mean you'll have a difficult life. There are still people you'll meet who will make you feel loved, days that will make you smile and moments that will remind you why life is worth enjoying. Better days are possible. ❤️🫂`,

    `I hope you have a year where you don't need to force anything. The right friendships feel natural, the right opportunities make sense and the right people make you feel comfortable being yourself. May you stop chasing things that aren't meant for you and start appreciating the beautiful things already coming your way. Trust yourself a little more this year. Happy 2027! 🌸`,

    `I wish you success, but I also wish you the time and health to enjoy it. I wish you money, but also people with whom you can share beautiful experiences. I wish you achievements, but also peaceful nights when you can simply sit back and feel proud of yourself. I hope you get a life that isn't just successful on paper but genuinely happy in reality. ❤️`,

    `Let's hope this year is full of unexpected good things. A message from someone you've missed, an opportunity you weren't expecting, a trip that gets planned out of nowhere, a dream that finally comes true or just a random day that turns out absolutely perfect. Sometimes life surprises us when we least expect it. I hope 2027 has plenty of those moments waiting for you! 🥹✨`,

    `I hope you learn to appreciate yourself a little more this year. Your efforts, your kindness, your patience, your progress and even the way you keep going when things aren't easy. You don't always need someone else to tell you that you're doing well. Sometimes you need to look in the mirror and give yourself a little credit. I'm wishing you a year full of self-love and happiness! 💗`,

    `Before this year gets busy with all its plans and responsibilities, I just want to say that I hope you're genuinely happy. I hope you have good health, enough opportunities, people who love you and a reason to look forward to tomorrow. Don't let the little problems steal all your attention from the beautiful things happening around you. Enjoy your life, okay? Lots of love! ❤️`,

    `And finally, if this message happens to reach you, I hope you know that I'm wishing you nothing but good things. I hope 2027 is filled with beautiful surprises, genuine friendships, unforgettable memories, endless laughter and moments that make you feel lucky to be alive. Whatever happened last year, let this be a fresh start. Take care of your health, look after the people you love, chase your dreams and please don't forget to enjoy the journey. I hope you get everything your heart has been wishing for. Happy New Year 2027! 🎆❤️🫶`,
  ];

  // Custom wishes for selected visitors.
  // Temporary dummy wishes — replace later with your actual wishes.

  const customWishes = {
    dumbo: [
      `Happy New Year, Dumbooo! 🎉❤️ Another year has passed, and unfortunately, you're still the same irritating little creature I have to tolerate every single day. I was genuinely hoping 2027 would bring you some maturity, but I guess miracles take time. 😂 Anyway, jokes apart, I hope you stay happy, healthy and keep smiling that silly smile of yours. May all your dreams come true, may you get everything you wish for, and may you finally learn to listen to me once in a while. (Okay, that last one is impossible.) Love you, idiot! ❤️😭`,

      `Dear Dumbo, congratulations on surviving another year of being dramatic for absolutely no reason. 😂 Your talent for turning the smallest problem into a full Bollywood movie deserves an award. I hope 2027 brings you lots of happiness, success, good health and maybe just 2% less drama. May you always have reasons to smile, unlimited food to eat and someone patient enough to handle your nonsense. And don't worry, I'll continue being your unpaid personal bodyguard and professional headache. Happy New Year, stupid! ❤️🤣`,

      `Happy New Year to the world's most annoying but somehow irreplaceable sister! ❤️ I don't know what good karma I did to deserve you, but sometimes I seriously question the universe's decision. 😂 You steal my peace, irritate me for fun, argue like your life depends on it and still somehow manage to be one of my favourite people. I hope this year gives you everything beautiful, protects your smile and keeps you away from sadness. No matter how much I tease you, remember I'll always be there for you. Unfortunately for you, that means forever. 😭❤️`,

      `Hey Dumbo! Welcome to 2027! 🥳 May your beauty increase, your intelligence finally load, your attitude come down a little and your common sense get a software update. 😂 May you get everything you want this year, from beautiful memories to unlimited happiness. Keep being your weird, crazy and lovable self. Never change too much because honestly, who else would I bully if you became sensible? Love you, my favourite headache! ❤️🐘`,

      `Okay Dumbo, jokes aside for a moment. ❤️ I know I irritate you, tease you, fight with you and sometimes act like you're the biggest headache in my life, but honestly, I wouldn't trade having you as my sister for anything. I hope 2027 brings you endless happiness, good health, success and all the little things that make your heart smile. I hope you never have to hide your tears, never doubt your worth and always have someone beside you when life gets difficult. Keep laughing, keep being crazy and keep annoying me because life would honestly be a little boring without you. Just don't get too emotional after reading this. Your Dumbo certificate is permanent. 😂😭❤️ Love you, sis!`,
    ],

    brainlessgirl: [
      `Happy New Year, Brainless Girl! 🤣❤️ Another year has passed, and I'm still waiting for your brain to make a guest appearance! Your mind is probably 90% K-drama, 5% C-drama and 5% thoughts about Korea and mountains. 😭😂 I hope 2027 brings you good marks, happiness, lots of adventures and maybe a chance to visit Korea. But please, don't start speaking Korean in class just because you've watched three dramas! 😂 Stay crazy, keep smiling and try to use that little brain sometimes. Happy New Year! ❤️`,

      `Happy New Year to the girl who hasn't visited Korea yet but somehow knows more about it than her own hometown! 😂😭 I hope you finally get to see those beautiful mountains, snowy roads and dreamy places you've been watching on screen. May your favourite actors stay handsome, your dramas get happy endings and your exams become surprisingly easy. Because honestly, we can't depend on your brain for that! 🤣❤️`,

      `Happy New Year, Drama Queen! 😂 Your life has three priorities: K-dramas, C-dramas and dreaming about mountains. Studying is apparently just a guest appearance! 😭🤣 I hope this year you get good grades, make beautiful memories and achieve everything you want. Also, please remember that the characters in your dramas are fictional. Don't start searching for a second lead in your classroom! 😂❤️`,

      `Dear Brainless Girl,
Congratulations on surviving another year with absolutely no improvement in your brain's software! 🤣 Your drama knowledge is impressive, your Korea obsession is legendary, but your academic performance needs a little plot twist. 😂 May 2027 bring you success, happiness, good health and a beautiful trip to the mountains. Keep dreaming big, but don't forget to complete your homework before the next episode! 😭❤️`,

      `Happy New Year, you little walking drama encyclopedia! 🤣❤️ I hope 2027 gives you everything — beautiful mountains, a trip to Korea, unlimited K-dramas, C-dramas with perfect endings and a brain upgrade with at least 2 GB of extra storage! 😭😂 May your marks be high, your stress be low and your happiness be unlimited. Never stop being your weird, funny self. And remember, if life ever gets difficult, don't wait for a handsome Korean hero to rescue you. Pick up your books and rescue yourself! 🤣❤️`,
    ],

    motki: [
      `Happy New Year, Motki! ❤️😂 Another year has started, but I don't think your eating habits or your cuteness are going to change anytime soon. Bas khana, sona aur sabko pareshan karna — that's your full-time job! 🤣 Jokes apart, I hope 2027 brings you loads of happiness, good health, success and everything your little heart wishes for. Stay the same crazy, adorable person you are. Love you, Motki! 🫂❤️`,

      `Happy New Year to my favourite Motki! 🥳❤️ I hope this year brings you unlimited happiness, endless food and absolutely no shortage of snacks. 😂 May your favourite food always be available, your mood always be good, and your problems disappear faster than food from your plate. 🤣 Keep smiling and keep being the lovely little troublemaker you are. Love you! ❤️`,

      `Happy New Year, Motki! 😂❤️ New year, new beginnings, but your attitude is still running on the old version. Update karwa le thoda! 🤣 Don't ever stop being your funny, dramatic and slightly pagal self. I genuinely hope you achieve everything you dream of and get all the happiness you deserve. And yes, please remain a little less annoying this year. No promises, I know! 😂🫂`,

      `Happy New Year to the girl who can create a problem out of absolutely nothing and then act like she's the most innocent person alive. 😭😂 Motki, may 2027 be filled with beautiful memories, crazy laughter, success and lots of love. Life would honestly be a little boring without your nonsense. So never change too much, okay? ❤️`,

      `Oye Motki! Happy New Year! 😂❤️ Another year of tolerating your drama, your nakhre, your random demands and your unlimited bakbak. I deserve an award for this patience, seriously! 🏆🤣 But honestly, I'm really lucky to have you. I hope you always stay happy, healthy and smiling. May all your dreams come true, and may life give you countless reasons to laugh. No matter how much I tease you, you'll always be special to me. Lots of love, Motki! 🫂❤️`,
    ],
  };

  // Name aliases.
  const nameAliases = {
    rajni: "dumbo",
    rajju: "dumbo",
    rajnandani: "dumbo",
    laxmi: "brainlessgirl",
    shrabani: "motki",
  };

  const greetingNames = {
    dumbo: "Dumbo",
    brainlessgirl: "Brainless Girl",
    motki: "Motki",
  };

  function normalizeName(name) {
    return String(name || "")
      .trim()
      .toLowerCase();
  }

  function getGreetingName(name) {
    const normalizedName = normalizeName(name);
    const nickname = nameAliases[normalizedName];

    return nickname ? greetingNames[nickname] : String(name || "").trim();
  }

  function getWishForName(name) {
    const normalizedName = normalizeName(name);
    const nickname = nameAliases[normalizedName];

    if (nickname && customWishes[nickname]) {
      const personWishes = customWishes[nickname];

      const randomIndex = Math.floor(Math.random() * personWishes.length);

      return personWishes[randomIndex];
    }

    return getRandomWish();
  }

  function getRandomWish() {
    const randomIndex = Math.floor(Math.random() * wishes.length);
    return wishes[randomIndex];
  }

  // Public API used by main.js.
  window.NewYearWishes = {
    getRandomWish,
    getGreetingName,
    getWishForName,
    total: wishes.length,
  };
})();
