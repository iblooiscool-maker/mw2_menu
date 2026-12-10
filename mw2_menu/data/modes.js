// Modes, text and image paths. Edit this file, or ask Claude for a new iteration.
// Every image is optional: if a file is missing, a gradient placeholder is shown instead.
window.MENU = {
  "background": "assets/images/background.jpg",
  "groups": [
    {
      "label": "Multiplayer",
      "modes": [
        {
          "name": "Ground War",
          "tag": "Multiplayer",
          "facts": [
            [
              "Team size",
              "32 v 32"
            ],
            [
              "Map size",
              "Large"
            ]
          ],
          "alt": "Close-up of a hooded soldier with a face covered in black lettering and cloud tattoos, aiming over the sights of a rifle.",
          "desc": "Large teams fight to capture and defend objectives. Play on foot or use vehicles.",
          "art": "assets/images/modes/ground-war.jpg",
          "thumb": "assets/images/thumbs/ground-war.jpg",
          "fallback": "linear-gradient(130deg,#273129,#7A3B2E 55%,#171C19)"
        },
        {
          "name": "Invasion",
          "tag": "Multiplayer",
          "facts": [
            [
              "Team size",
              "Up to 32 v 32"
            ],
            [
              "Map size",
              "Large"
            ]
          ],
          "alt": "Profile of a bearded man in a beanie, split by a gold stripe that reveals a mechanical skull mask on the other half of his head.",
          "desc": "Large teams fight together. Real players and computer-controlled soldiers are both in the match.",
          "art": "assets/images/modes/invasion.jpg",
          "thumb": "assets/images/thumbs/invasion.jpg",
          "fallback": "linear-gradient(100deg,#171C19,#5E4B3C 55%,#8C6E55)"
        },
        {
          "name": "Private Match",
          "tag": "Multiplayer",
          "facts": [
            [
              "Players",
              "People you invite"
            ],
            [
              "Rules",
              "Set by you"
            ]
          ],
          "alt": "Two armed operators in tactical gear take cover beside a worn green and orange bus, aiming their rifles.",
          "desc": "Build your own match. Choose the maps, modes, rules and players.",
          "art": "assets/images/modes/private-match.jpg",
          "thumb": "assets/images/thumbs/private-match.jpg",
          "fallback": "linear-gradient(135deg,#273129,#33463A 55%,#171C19)"
        }
      ]
    },
    {
      "label": "Campaign",
      "modes": [
        {
          "name": "Resume Game",
          "tag": "Campaign",
          "facts": [
            [
              "Current mission",
              "Countdown"
            ]
          ],
          "alt": "Close-up of a mustached soldier in a helmet with night-vision mounts, with a masked skull-faced soldier at the right and red splatter across the image.",
          "desc": "Pick up the campaign at your last checkpoint.",
          "art": "assets/images/modes/resume-game.jpg",
          "thumb": "assets/images/thumbs/resume-game.jpg",
          "fallback": "linear-gradient(120deg,#171C19,#3A4A52 55%,#5B6E8F)"
        },
        {
          "name": "New Game",
          "tag": "Campaign",
          "facts": [
            [
              "Story",
              "Starts at mission one"
            ]
          ],
          "alt": "A bearded soldier in a bush hat crouches on a grassy mountainside holding a rifle, with misty cliffs behind him.",
          "desc": "Start the campaign from the beginning.",
          "art": "assets/images/modes/new-game.jpg",
          "thumb": "assets/images/thumbs/new-game.jpg",
          "fallback": "linear-gradient(60deg,#171C19,#2B3A2E 55%,#44553F)"
        },
        {
          "name": "Mission Select",
          "tag": "Campaign",
          "facts": [
            [
              "Missions",
              "Pick any one"
            ]
          ],
          "alt": "A silver skull wrapped in a red snake, set on a round medal ringed with bullets, against red smoke.",
          "desc": "Replay any campaign mission you have already unlocked.",
          "art": "assets/images/modes/mission-select.jpg",
          "thumb": "assets/images/thumbs/mission-select.jpg",
          "fallback": "linear-gradient(150deg,#171C19,#3A4F44 55%,#6C8F5A)"
        },
        {
          "name": "Cinematics",
          "tag": "Campaign",
          "facts": [
            [
              "Type",
              "Watch only"
            ]
          ],
          "alt": "A soldier in night-vision goggles and dark gear stands in heavy rain, holding a rifle.",
          "desc": "Watch unlocked campaign cutscenes without playing the missions.",
          "art": "assets/images/modes/cinematics.jpg",
          "thumb": "assets/images/thumbs/cinematics.jpg",
          "fallback": "linear-gradient(80deg,#171C19,#3A3F4A 55%,#5B6E8F)"
        }
      ]
    },
    {
      "label": "Cooperative",
      "modes": [
        {
          "name": "Low Profile",
          "tag": "Cooperative",
          "facts": [
            [
              "Players",
              "You and a partner"
            ],
            [
              "Stars",
              "2 of 3"
            ]
          ],
          "alt": "A soldier in a skull mask, sunglasses and headset holds a rifle in a misty mountain landscape, with a second soldier crouching behind.",
          "desc": "Team up with a partner. Sneak into enemy territory at night and recover sensitive materials.",
          "art": "assets/images/modes/low-profile.jpg",
          "thumb": "assets/images/thumbs/low-profile.jpg",
          "fallback": "linear-gradient(110deg,#171C19,#33463A 55%,#5F7F45)"
        },
        {
          "name": "Denied Area",
          "tag": "Cooperative",
          "facts": [
            [
              "Players",
              "You and a partner"
            ],
            [
              "Stars",
              "2 of 3"
            ]
          ],
          "alt": "A soldier in a skull mask and helmet aims a sniper rifle along a dim industrial corridor.",
          "desc": "Team up with a partner. Find and destroy the enemy's anti-aircraft defenses.",
          "art": "assets/images/modes/denied-area.jpg",
          "thumb": "assets/images/thumbs/denied-area.jpg",
          "fallback": "linear-gradient(70deg,#171C19,#3A4A52 55%,#6C8F5A)"
        },
        {
          "name": "Defender: Mt. Zaya",
          "tag": "Cooperative",
          "facts": [
            [
              "Players",
              "You and a partner"
            ],
            [
              "Stars",
              "3 of 3"
            ]
          ],
          "alt": "A helmeted soldier in goggles holds a rifle in front of burning, ruined buildings under an orange sky, with a helicopter at the right.",
          "desc": "Team up with a partner. Defend three observatory hardpoints from six waves of enemies who try to plant bombs.",
          "art": "assets/images/modes/defender-mt-zaya.jpg",
          "thumb": "assets/images/thumbs/defender-mt-zaya.jpg",
          "fallback": "linear-gradient(140deg,#171C19,#44553F 55%,#8CB35C)"
        }
      ]
    }
  ]
};
