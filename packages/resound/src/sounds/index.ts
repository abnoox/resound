import { aiThinkingSounds } from "./ai-thinking.js";
import { buttonsSounds } from "./buttons.js";
import { celebrateSocialSounds } from "./celebrate-social.js";
import { confirmationSounds } from "./confirmation.js";
import { errorsSounds } from "./errors.js";
import { fintechCommerceSounds } from "./fintech-commerce.js";
import { hoverMoveSounds } from "./hover-move.js";
import { interfaceTouchesSounds } from "./interface-touches.js";
import { natureSoftSounds } from "./nature-soft.js";
import { notificationsSounds } from "./notifications.js";
import { objectsFoleySounds } from "./objects-foley.js";
import { togglesSounds } from "./toggles.js";
import { typingCountersSounds } from "./typing-counters.js";
import { videoMotionSounds } from "./video-motion.js";
import { lumenSoundNames, lumenSounds } from "./lumen.js";

export const sounds = {
  ...aiThinkingSounds,
  ...buttonsSounds,
  ...celebrateSocialSounds,
  ...confirmationSounds,
  ...errorsSounds,
  ...fintechCommerceSounds,
  ...hoverMoveSounds,
  ...interfaceTouchesSounds,
  ...natureSoftSounds,
  ...notificationsSounds,
  ...objectsFoleySounds,
  ...togglesSounds,
  ...typingCountersSounds,
  ...videoMotionSounds,
  ...lumenSounds,
};

export type SoundName = keyof typeof sounds;
export const soundNames = Object.keys(sounds) as SoundName[];

export interface SoundCategory {
  readonly name: string;
  readonly sounds: readonly SoundName[];
}

export const soundCategories: readonly SoundCategory[] = [
  {
    name: "Buttons",
    sounds: [
      "softTap", "crispClick", "woodTap", "glassTap", "feltTap",
      "bubbleTap", "deepKnock", "plasticClick", "ceramicTap", "tinyTick",
    ],
  },
  {
    name: "Hover & move",
    sounds: [
      "hoverTint", "hoverRise", "swish", "whooshUp", "whooshDown", "slideIn",
      "slideOut", "pageTurn", "dragLift", "dragDrop", "snapIn", "whooshSoft",
    ],
  },
  {
    name: "Toggles",
    sounds: [
      "toggleOn", "toggleOff", "checkboxTick", "sliderNotch", "sliderRelease",
      "switchClick", "tabSwitch", "radioPick", "lockClick", "keySwitch",
    ],
  },
  {
    name: "Confirmation",
    sounds: [
      "successChime", "doubleTick", "saved", "doneCheck", "approved", "copied",
      "sent", "ticked", "twoBells", "toastClink", "sparkle", "confetti",
    ],
  },
  {
    name: "Errors",
    sounds: [
      "softNo", "denied", "wrongKey", "lowFall", "buzz",
      "warningBeep", "doubleBuzz", "alertPing", "blocked", "retry",
    ],
  },
  {
    name: "Notifications",
    sounds: [
      "ping", "marimbaPing", "glassNote", "woodNote", "deskBell",
      "message", "mention", "twoNoteHi", "bip", "chimeUp",
    ],
  },
  {
    name: "Typing & counters",
    sounds: [
      "keyClick", "keySoft", "enterKey", "backspace", "typewriter", "penClick",
      "penWrite", "digitRoll", "countTick", "counterUp", "counterDown",
    ],
  },
  {
    name: "AI & thinking",
    sounds: [
      "promptSend", "thinking", "deepThink", "answerReady", "magic",
      "shimmerThink", "pondering", "agentDone", "answerBloom", "typingDots",
    ],
  },
  {
    name: "Celebrate & social",
    sounds: [
      "victory", "levelUp", "youDidIt", "partyPopper", "champagne", "star",
      "likePop", "heartFill", "followPop", "sharePop", "bookmarkTuck",
    ],
  },
  {
    name: "Nature & soft",
    sounds: [
      "droplet", "ripple", "rainDrop", "cloudPuff",
      "leafFlick", "windSoft", "waterDrop", "breeze",
    ],
  },
  {
    name: "Fintech & commerce",
    sounds: [
      "coinSpin", "transferComplete", "salaryCredited", "kycVerified",
      "balanceUpdated", "moneyIn", "cardTap", "nfcBeep", "orderPlaced",
      "intoCart", "quantityUp", "quantityDown", "checkout", "couponApplied",
      "outOfStock", "removeItem",
    ],
  },
  {
    name: "Objects & foley",
    sounds: [
      "cablePull", "plugIn", "allConnected", "glassTing", "glassCrack",
      "glassCount", "cork", "canOpen", "tapePeel", "paperTear", "shutter",
      "trashDrop", "intoBin", "bookOpen", "envelopeOpen", "clothTouch",
      "ceramicClink", "pebbleDrop",
    ],
  },
  {
    name: "Video & motion",
    sounds: [
      "filmRise", "horizonHit", "airWipe", "reverseSuck", "tapeBrake",
      "flashCut", "subDrop", "pulseZoom", "stutterGlitch", "titleBloom",
      "clipSnap", "sweepDown", "lensPull", "montageTick", "driftTape",
      "punchIn", "whipPan", "reelStart", "reelStop", "skySweep",
      "darkRise", "brightHit", "softCut", "frameSnap", "staticBloom",
      "sloMoDive", "speedRamp", "heartbeatCut", "radioTune", "signalLost",
      "cinemaSwell", "impactEcho", "projectorFlutter", "fadeVeil",
    ],
  },
  {
    name: "Lumen",
    sounds: lumenSoundNames as SoundName[],
  },
  {
    name: "Interface touches",
    sounds: [
      "pressGlass", "chipSelect", "tabFlip", "modalRise",
      "toastDrop", "sliderGlide", "loaderTick", "markDone",
      "pillPress", "dotBounce", "ringFocus", "swipeNext",
      "swipeBack", "popoverUp", "popoverDown", "badgeUnlock",
      "checkboxInk", "radioDot", "sliderDetent", "menuOpen",
      "menuClose", "tooltipIn", "drawerSlide", "stepForward",
      "stepBack", "refreshSpin", "sendPulse", "inlineEdit",
    ],
  },
];

