/**
 * What a body can do because of a mutation, beyond swimming, eating and resting. Every entry belongs
 * to one gene and stands for something that living or fossil relatives do. Nothing is free: each
 * one costs energy, breath or time, or the chance to do anything else meanwhile.
 */
import type { LineageId } from './trees';

/** Held for as long as it lasts. The body stays where it is. */
export interface Posture {
  /** Seconds to get into it, and out of it again. */
  time: number;
  /** Share of a bite it stops. */
  guard?: number;
  /** Share of the distance at which others notice you that it takes away. */
  hide?: number;
  /** Share of the upkeep it saves. */
  thrift?: number;
  /** Share of the oxygen uptake it costs. */
  stifle?: number;
  /** Share of heat, poison, ultraviolet light and viruses it keeps out. */
  seal?: number;
  /** Senses reach this many times as far. */
  sense?: number;
  /** Neither feeds nor grows meanwhile. */
  closed?: boolean;
  /** Only on the ground. */
  ground?: boolean;
  /** Draws food in from this far, in own sizes. */
  draw?: number;
  /** Rises by itself, units per second. */
  rise?: number;
}

/** Done in a moment, and then not again for a while. */
export interface Strike {
  /**
   * stun: harms one animal and paralyses it for a while. pull: brings prey to the mouth.
   * cloud: drives off every hunter around. reel: pulls in loose food. dash: one violent stroke.
   */
  kind: 'stun' | 'pull' | 'cloud' | 'reel' | 'dash';
  /** Seconds until it can be done again. */
  wait: number;
  energy: number;
  /** How far it reaches beyond the body, in own sizes. */
  reach: number;
  /** Strength of a stun. Defaults to the sting. */
  power?: number;
  /** Without this gene it hurts, but hardly paralyses. */
  venom?: string;
  /** Away from where it is looking, without turning round first. */
  back?: boolean;
}

export type AbilityIcon = 'reel' | 'sense' | 'shut' | 'float' | 'cloud' | 'dart' | 'curl' | 'strain' | 'dash' | 'dig' | 'shoal' | 'grab' | 'tail' | 'freeze';

export interface Ability {
  /** The gene it comes from. */
  id: string;
  label: string;
  icon: AbilityIcon;
  /** What the body is doing, for the line above the orders. */
  doing: string;
  /** What it is good for and what it costs. */
  text: string;
  posture?: Posture;
  strike?: Strike;
  /** Seeks out its own kind. */
  shoal?: string;
  /** What instinct uses it for: against a hunter, or against hunger. */
  reflex?: 'danger' | 'hunger';
}

const listen = (sense = 1.9): Posture => ({ time: 0.5, sense });

const LIST: Record<LineageId, Ability[]> = {
  luca: [
    { id: 'pili', label: 'Reel in', icon: 'reel', doing: 'Reeling in', text: 'Throws out threads and pulls in every bit of food around you.', strike: { kind: 'reel', wait: 6, energy: 2.5, reach: 8 } },
    { id: 'chemo', label: 'Taste the water', icon: 'sense', doing: 'Tasting the water', text: 'Holds still and smells twice as far. You cannot swim meanwhile.', posture: listen(2) },
  ],
  archaeon: [
    { id: 'arms', label: 'Reach out', icon: 'reel', doing: 'Reaching out', text: 'Stretches every arm and draws in the food around you.', strike: { kind: 'reel', wait: 5, energy: 2.5, reach: 9 } },
    { id: 'slow', label: 'Go dormant', icon: 'shut', doing: 'Dormant', text: 'Almost everything stops. You need a fifth of the energy, and you neither feed nor grow.', posture: { time: 2, thrift: 0.8, closed: true }, reflex: 'hunger' },
    { id: 'aerophobe', label: 'Feel for oxygen', icon: 'sense', doing: 'Feeling for oxygen', text: 'Holds still and senses twice as far.', posture: listen(2) },
  ],
  cyano: [
    { id: 'vesicles', label: 'Float up', icon: 'float', doing: 'Floating up', text: 'Fills its gas vesicles and rises without any effort.', posture: { time: 1, rise: 3, thrift: 0.1 } },
    { id: 'toxin', label: 'Release poison', icon: 'cloud', doing: 'Releasing poison', text: 'A cloud that every hunting cell near you turns away from. It takes a while to make more.', strike: { kind: 'cloud', wait: 22, energy: 12, reach: 8 }, reflex: 'danger' },
  ],
  protist: [
    { id: 'harpoons', label: 'Fire harpoons', icon: 'dart', doing: 'Taking aim', text: 'Fires a volley at one cell within four body lengths. Small ones are paralysed, large ones let go of you.', strike: { kind: 'stun', wait: 7, energy: 6, reach: 7 }, reflex: 'danger' },
    { id: 'cyst', label: 'Form a cyst', icon: 'shut', doing: 'Sealed in its cyst', text: 'A hard wall, and almost no upkeep. Most hunters cannot digest it. Building it takes three seconds, and so does getting out.', posture: { time: 3, thrift: 0.88, guard: 0.82, hide: 0.3, seal: 0.85, closed: true }, reflex: 'hunger' },
    { id: 'shell', label: 'Withdraw', icon: 'curl', doing: 'Withdrawn into its shell', text: 'Pulls everything into the shell. Hardly anything gets through, and you cannot eat or move.', posture: { time: 0.6, guard: 0.92, closed: true }, reflex: 'danger' },
    { id: 'collar', label: 'Sit and strain', icon: 'strain', doing: 'Straining the water', text: 'Stays put and lets the whip draw water through the collar. The bacteria come to you.', posture: { time: 1, thrift: 0.25, draw: 4 } },
    { id: 'signals', label: 'Listen in', icon: 'sense', doing: 'Listening in', text: 'Holds still and reads the signals of others from twice as far.', posture: listen(2) },
    { id: 'cilia', label: 'Back off', icon: 'dash', doing: 'Backing off', text: 'Every cilium reverses its stroke, and you shoot backwards.', strike: { kind: 'dash', wait: 3.5, energy: 2, reach: 0, back: true }, reflex: 'danger' },
  ],
  alga: [
    { id: 'bitter', label: 'Release bitters', icon: 'cloud', doing: 'Releasing bitters', text: 'Grazers near you taste it and turn away. It takes a while to make more.', strike: { kind: 'cloud', wait: 22, energy: 12, reach: 8 }, reflex: 'danger' },
    { id: 'zygote', label: 'Armour up', icon: 'shut', doing: 'Sealed in its armour', text: 'Wraps up in the toughest stuff a cell can make. Hunters give up on it, and you do not feed or grow.', posture: { time: 3, thrift: 0.88, guard: 0.85, seal: 0.92, closed: true }, reflex: 'hunger' },
    { id: 'twin', label: 'Shock stroke', icon: 'dash', doing: 'Shooting backwards', text: 'Throws both whips forward at once, and you shoot backwards.', strike: { kind: 'dash', wait: 3.5, energy: 2, reach: 0, back: true }, reflex: 'danger' },
  ],
  animal: [
    { id: 'stingers', label: 'Sting', icon: 'dart', doing: 'Closing in to sting', text: 'Fires its stinging cells into one animal within reach. Small prey is paralysed, hunters let go.', strike: { kind: 'stun', wait: 6, energy: 5, reach: 0.9 }, reflex: 'danger' },
    { id: 'burrow', label: 'Dig in', icon: 'dig', doing: 'Dug in', text: 'Pushes under the mat and out of sight. There is less oxygen down there, so you cannot stay for ever.', posture: { time: 1.8, hide: 0.95, stifle: 0.55, ground: true, closed: true }, reflex: 'danger' },
    { id: 'muscle', label: 'Dash', icon: 'dash', doing: 'Dashing', text: 'One hard pull of every muscle. It takes breath to do it again.', strike: { kind: 'dash', wait: 4, energy: 3, reach: 0 }, reflex: 'danger' },
    { id: 'nerves', label: 'Feel around', icon: 'sense', doing: 'Feeling around', text: 'Holds still and feels twice as far.', posture: listen() },
  ],
  chordate: [
    { id: 'filter', label: 'Bury and filter', icon: 'strain', doing: 'Filtering the current', text: 'Buries its tail in the sand and lets the current bring plankton. Hard to see, and slow to leave.', posture: { time: 1.8, hide: 0.8, thrift: 0.2, draw: 3.3, ground: true } },
    { id: 'mucus', label: 'Slime', icon: 'cloud', doing: 'Giving off slime', text: 'Clogs the gills of every hunter close to you. The glands need a while to fill again.', strike: { kind: 'cloud', wait: 24, energy: 12, reach: 3.4 }, reflex: 'danger' },
    { id: 'shoal', label: 'Join a shoal', icon: 'shoal', doing: 'Swimming with the shoal', text: 'Swims with its own kind. A hunter finds it hard to pick one out of many.', shoal: 'haikouichthys' },
    { id: 'tailfin', label: 'Fast start', icon: 'dash', doing: 'Fast start', text: 'Bends into a C and snaps straight. Gone in a blink, and out of breath soon after.', strike: { kind: 'dash', wait: 4, energy: 3, reach: 0 }, reflex: 'danger' },
    { id: 'ear', label: 'Listen', icon: 'sense', doing: 'Listening', text: 'Holds still and hears movement from twice as far.', posture: listen() },
  ],
  arthropod: [
    { id: 'enroll', label: 'Roll up', icon: 'curl', doing: 'Rolled up', text: 'Nothing but shell on the outside. You cannot see, run or breathe well while you are rolled up.', posture: { time: 0.7, guard: 0.94, stifle: 0.6, closed: true }, reflex: 'danger' },
    { id: 'plough', label: 'Dig in', icon: 'dig', doing: 'Dug in', text: 'Pulls the mud over its back. Hardly anything finds you, and there is less oxygen.', posture: { time: 1.6, hide: 0.95, stifle: 0.45, ground: true, closed: true }, reflex: 'danger' },
    { id: 'graspers', label: 'Grab', icon: 'grab', doing: 'Reaching for prey', text: 'Snatches prey from in front of you and brings it to your mouth.', strike: { kind: 'pull', wait: 2.6, energy: 2, reach: 0.75 } },
    { id: 'antennae', label: 'Taste the water', icon: 'sense', doing: 'Tasting the water', text: 'Holds still and spreads its feelers. You sense twice as far.', posture: listen(2) },
  ],
  fish: [
    { id: 'suction', label: 'Suck in', icon: 'grab', doing: 'Lining up', text: 'Opens its mouth so fast that the water carries the prey in with it.', strike: { kind: 'pull', wait: 2.4, energy: 2, reach: 0.7 } },
    { id: 'electro', label: 'Feel for nerves', icon: 'sense', doing: 'Feeling for nerves', text: 'Holds still and senses the faint current of living muscle, even behind rocks.', posture: listen(2) },
    { id: 'myelin', label: 'Fast start', icon: 'dash', doing: 'Fast start', text: 'Bends into a C and snaps straight before the hunter has closed its mouth.', strike: { kind: 'dash', wait: 3.2, energy: 4, reach: 0 }, reflex: 'danger' },
  ],
  scorpion: [
    { id: 'pincers', label: 'Grab', icon: 'grab', doing: 'Reaching for prey', text: 'Shoots out both claws and drags the prey to its mouth.', strike: { kind: 'pull', wait: 2.6, energy: 2.5, reach: 0.9 } },
    { id: 'telson', label: 'Swing the tail', icon: 'tail', doing: 'Swinging its tail', text: 'Slashes at whatever is close. Even large hunters let go. With venom, small prey is paralysed.', strike: { kind: 'stun', wait: 6, energy: 5, reach: 0.9, venom: 'venom' }, reflex: 'danger' },
    { id: 'mottled', label: 'Freeze', icon: 'freeze', doing: 'Frozen', text: 'Does not move a leg and looks like the reef. It works for as long as you keep still.', posture: { time: 0.3, hide: 0.86 } },
    { id: 'slits', label: 'Feel the ground', icon: 'sense', doing: 'Feeling the ground', text: 'Holds still and feels footsteps from twice as far.', posture: listen() },
  ],
  tetrapod: [
    { id: 'hips', label: 'Kick off', icon: 'dash', doing: 'Kicking off', text: 'One hard kick of the hind limbs.', strike: { kind: 'dash', wait: 4, energy: 4, reach: 0 }, reflex: 'danger' },
    { id: 'neck', label: 'Snap', icon: 'grab', doing: 'Lining up', text: 'Whips its head sideways at anything close, without turning the body.', strike: { kind: 'pull', wait: 2.4, energy: 2, reach: 0.6 } },
    { id: 'stapes', label: 'Listen', icon: 'sense', doing: 'Listening', text: 'Holds still, with its jaw on the ground, and hears twice as far.', posture: listen() },
  ],
  arachnid: [
    { id: 'silk', label: 'Spin a retreat', icon: 'dig', doing: 'In its silk retreat', text: 'Lines a hollow with silk and waits. Hard to find, and every step nearby pulls a thread.', posture: { time: 3, hide: 0.9, sense: 1.6, ground: true } },
    { id: 'stinger', label: 'Sting', icon: 'tail', doing: 'Closing in to sting', text: 'Strikes over its back. Small prey is paralysed. The bulb needs time to refill.', strike: { kind: 'stun', wait: 7, energy: 5, reach: 0.8 }, reflex: 'danger' },
    { id: 'hydraulic', label: 'Dash', icon: 'dash', doing: 'Dashing', text: 'Blood pressure snaps all eight legs straight.', strike: { kind: 'dash', wait: 3.5, energy: 3, reach: 0 }, reflex: 'danger' },
    { id: 'hairs', label: 'Feel the air', icon: 'sense', doing: 'Feeling the air', text: 'Holds still and feels the faintest draught from twice as far.', posture: listen(2) },
  ],
};

/** Everything a lineage could learn to do. */
export const ABILITIES: Readonly<Record<LineageId, readonly Ability[]>> = LIST;

/** What this genome can do, in the order in which the mutations came. */
export function abilitiesOf(lineage: LineageId, genome: readonly string[]): Ability[] {
  return genome.map((g) => LIST[lineage].find((a) => a.id === g)).filter((a) => a !== undefined);
}
