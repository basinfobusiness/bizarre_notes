'use strict';

const truth = `<h1>The truth is out there.</h1>
<p class="lead">The truth is that the Creator is not a male. The lie is that the Creator is a male, there should be no father, and son and holy spirit. You rebuke the vatican way and still practice it? Bunch of hypocrites. The Big Bang is the beginning of the universe.</p>`;

const thecreator = `<h1 id="the-truth-heading">The Creator is not a male</h1>
        <p class="lead" id="the-truth">When the Creator spoke with Moses(Musa) physically, The Creator was not referring to a male entity when asked "who was before thee?". The creator answered, "I am who I am" <em>meaning</em> "I am the Creator, the Almighty." Not a male or female or any other thing called God/Jesus. The Creator creates. Uniqueness does not mean winner. Philippians 2:5-7</p>`;

const lie = `<h1 id="the-truth-heading">The Lie</h1>
<p class="lead" id="the-truth">The lie is that the Creator is a male. All prophets prayed to the creator, why then do you worship the prophets? You were warned not to worship idols, never forget. God(angel of death) is anubis. Homosexuals(human extinction engineering) walk with it.</p>`;

const bigbang = `<h1 id="the-truth-heading">The Big Bang</h1>
        <p class="lead" id="the-truth">The  holy scriptures have been edited and interpreted blasphemously over time. The creator said, &quot;<i>Let there be light, and there was light</i>&quot;. This is the beginning of the universe. Read Genesis Chapter 1. There should be nothing like god/God/GOD at that instance. It is blasphemy, that name was given to the cretator by humans when they tried to edit the holy scriptures after it had been compiled by other prophets. It is a very bad name to give to the creator. The creator does not need to consult anything to create, the creator just says &quot;<i>Let it be</i>&quot;, and it is so, hence big bang</p>`;


const getRandomMessage = function() {
    let message = [thecreator, lie, bigbang];
    let randomIndex = Math.floor(Math.random() * message.length);
    document.getElementById("main-content").innerHTML = message[randomIndex];   
}

setInterval(getRandomMessage, 50000);