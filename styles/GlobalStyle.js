// Fælles farver og styles for hele appen.
// Opbygget som i 05_Firebase: ét Farver-objekt og én GlobalStyle, som
// skærmene importerer med  import { GlobalStyle as GS, Farver } from '../styles/GlobalStyle';
//
// Regler, så skærmene hænger sammen:
// - alle afstande er på et 4px-gitter (4, 8, 12, 16, 20, 24, 32, 40 …)
// - tre tekstroller: tekst, broedtekst og daempet. svag er kun til pladsholdere og pile
// - én accent (mosgrøn), brugt sparsomt: valgt, link og det tal der betyder noget
// - hjørner: 8 på små knapper og mærker, 12 på knapper og felter, 16 på kort og paneler
// - signaturen er stencil-stregen: den stiplede linje, en tatovør tegner op med,
//   før nålen rammer huden. Den bruges kun på tomme felter

import { StyleSheet, Platform } from 'react-native';

export const Farver = {
  baggrund: '#FAF8F5',
  kort: '#FFFFFF',
  tekst: '#1A1918',
  // Brødteksten er mørkere end i første version. Brugertesten viste, at
  // beskrivelserne var svære at læse i den lysegrå farve.
  broedtekst: '#3A3632',
  daempet: '#6E695F',
  svag: '#9A948B',
  kant: '#E8E4DE',
  streg: '#F0ECE6',
  chip: '#F2EFEA',
  inaktiv: '#E4E0D9',
  accent: '#2F5D50',
  accentLys: '#EAF1EE',
  accentMoerk: '#2A473E',
  advarsel: '#8A6A3C',
  advarselLys: '#F5EEDF',
  // Guld til stjernerne, så vurderingen springer i øjnene (brugertesten).
  stjerne: '#C9A227',
  // Farven på kortets nåle
  naal: '#2F5D50',
  // Stencil-stregen på tomme felter
  stencil: '#C9C2B7',
  // Tekst og streger oven på det mørke kort, kameraet og billeder
  paaMoerk: '#FAF8F5',
  paaMoerkDaempet: '#B5AFA6',
  paaMoerkStreg: 'rgba(250,248,245,0.28)',
  paaMoerkFlade: 'rgba(250,248,245,0.14)',
  sort: '#000000',
};

// Baggrunde til avatarer. De skifter, så en række ikke bliver flad.
export const AvatarToner = [
  { baggrund: '#E7E1D8', tekst: '#5C574F' },
  { baggrund: '#DDE3DE', tekst: '#4E574F' },
  { baggrund: '#E3DDE6', tekst: '#574F5C' },
];

const skygge = Platform.select({
  ios: {
    shadowColor: '#1A1918',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  android: { elevation: 1 },
  default: {},
});

// Tal står lige brede (priser, vurderinger, tider), så de ikke hopper
const tal = { fontVariant: ['tabular-nums'] };

// Stencil-stregen
const stencil = { borderWidth: 1.5, borderStyle: 'dashed', borderColor: Farver.stencil };

// Fælles for de store knapper
const knapForm = {
  height: 48,
  borderRadius: 12,
  paddingHorizontal: 20,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 12,
};

export const GlobalStyle = StyleSheet.create({
  // --- Layout ---------------------------------------------------------------
  container: { flex: 1, backgroundColor: Farver.baggrund },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  skaermIndhold: { padding: 20, paddingBottom: 40 },
  raekke: { flexDirection: 'row', alignItems: 'center' },
  mellemrum: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sektion: { marginTop: 32 },

  // --- Tekst ----------------------------------------------------------------
  overskrift: { fontSize: 28, lineHeight: 34, fontWeight: '600', color: Farver.tekst, letterSpacing: -0.3 },
  underoverskrift: { fontSize: 18, lineHeight: 24, fontWeight: '600', color: Farver.tekst, marginBottom: 12 },
  titel: { fontSize: 16, lineHeight: 22, fontWeight: '600', color: Farver.tekst },
  broedtekst: { fontSize: 16, lineHeight: 24, color: Farver.broedtekst },
  meta: { fontSize: 14, lineHeight: 20, color: Farver.daempet },
  lille: { fontSize: 13, lineHeight: 18, color: Farver.daempet },
  etiket: { fontSize: 15, lineHeight: 20, fontWeight: '600', color: Farver.tekst, marginBottom: 12 },
  link: { fontSize: 14, lineHeight: 20, fontWeight: '600', color: Farver.accent },
  hjaelpetekst: {
    fontSize: 14, lineHeight: 20, fontWeight: '500', color: Farver.accent, textAlign: 'center', marginTop: 4,
  },

  // --- Knapper --------------------------------------------------------------
  knap: { ...knapForm, backgroundColor: Farver.tekst },
  knapTekst: { color: Farver.baggrund, fontSize: 16, fontWeight: '600' },
  knapSekundaer: { ...knapForm, backgroundColor: Farver.kort, borderWidth: 1, borderColor: Farver.kant },
  knapSekundaerTekst: { color: Farver.tekst, fontSize: 16, fontWeight: '600' },
  // Brugertesten: en knap der så aktiv ud men ikke gjorde noget, fik folk til
  // at tro at appen var gået i stå. Derfor har knappen nu en tydelig inaktiv tilstand.
  knapInaktiv: { ...knapForm, backgroundColor: Farver.inaktiv },
  knapInaktivTekst: { color: Farver.daempet, fontSize: 16, fontWeight: '600' },
  knapLille: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Farver.kant,
    backgroundColor: Farver.kort,
    alignItems: 'center',
    justifyContent: 'center',
  },
  knapLilleTekst: { fontSize: 13, fontWeight: '600', color: Farver.tekst },

  // --- Chips og segmenter ---------------------------------------------------
  chipRaekke: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    height: 36,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: Farver.kort,
    borderWidth: 1,
    borderColor: Farver.kant,
  },
  chipValgt: { backgroundColor: Farver.tekst, borderColor: Farver.tekst },
  chipTekst: { fontSize: 14, fontWeight: '500', color: Farver.tekst },
  chipTekstValgt: { color: Farver.baggrund },
  maerkat: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: Farver.chip,
  },
  maerkatTekst: { fontSize: 13, fontWeight: '500', color: Farver.tekst },
  // Ydre hjørne 12, luft 4, så det valgte felt har 8
  segment: {
    flexDirection: 'row',
    backgroundColor: Farver.streg,
    borderRadius: 12,
    padding: 4,
  },
  segmentValg: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 8 },
  segmentValgAktiv: { backgroundColor: Farver.kort, ...skygge },
  segmentTekst: { fontSize: 14, lineHeight: 20, color: Farver.daempet },
  segmentTekstAktiv: { fontWeight: '600', color: Farver.tekst },

  // --- Kort (kasser) og paneler ---------------------------------------------
  kort: {
    backgroundColor: Farver.kort,
    borderWidth: 1,
    borderColor: Farver.kant,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    ...skygge,
  },
  kortTitel: { fontSize: 17, lineHeight: 22, fontWeight: '600', color: Farver.tekst },
  kortUnder: { fontSize: 14, lineHeight: 20, color: Farver.daempet, marginTop: 4 },
  kortBund: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Farver.streg,
  },
  panel: {
    backgroundColor: Farver.kort,
    borderWidth: 1,
    borderColor: Farver.kant,
    borderRadius: 16,
    overflow: 'hidden',
  },
  panelRaekke: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: Farver.streg,
  },
  panelRaekkeSidst: { borderBottomWidth: 0 },
  pris: { ...tal, fontSize: 16, fontWeight: '600', color: Farver.tekst },
  // Et tomt felt: stencil-stregen, ingen ikoner
  tomtFelt: {
    ...stencil,
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // --- Avatar ---------------------------------------------------------------
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarTekst: { fontWeight: '600' },

  // --- Vurdering ------------------------------------------------------------
  stjerneRaekke: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  vurderingTal: { ...tal, fontSize: 16, fontWeight: '600', color: Farver.tekst, marginLeft: 4 },
  vurderingAntal: { ...tal, fontSize: 14, color: Farver.daempet, marginLeft: 4 },
  vurderingStor: { ...tal, fontSize: 40, lineHeight: 44, fontWeight: '600', color: Farver.tekst },

  // --- Felter ---------------------------------------------------------------
  input: {
    backgroundColor: Farver.kort,
    borderWidth: 1,
    borderColor: Farver.kant,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 48,
    fontSize: 16,
    color: Farver.tekst,
    marginBottom: 16,
  },
  inputFlerlinje: { minHeight: 112, textAlignVertical: 'top', lineHeight: 22, paddingTop: 12 },
  tegnTaeller: { ...tal, fontSize: 12, color: Farver.svag, textAlign: 'right', marginTop: -8, marginBottom: 20 },

  // --- Mærker og noter ------------------------------------------------------
  maerke: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 6, backgroundColor: Farver.accentLys },
  maerkeTekst: { fontSize: 12, fontWeight: '600', color: Farver.accent },
  maerkeAdvarsel: { backgroundColor: Farver.advarselLys },
  maerkeAdvarselTekst: { color: Farver.advarsel },
  maerkeNeutral: { backgroundColor: Farver.chip },
  maerkeNeutralTekst: { color: Farver.daempet },
  note: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: Farver.accentLys,
  },
  noteTekst: { flex: 1, fontSize: 14, lineHeight: 20, color: Farver.accentMoerk },
  noteNeutral: { backgroundColor: Farver.kort, borderWidth: 1, borderColor: Farver.kant },
  noteTekstNeutral: { color: Farver.daempet },

  // --- Dato og tid ----------------------------------------------------------
  dagRaekke: { gap: 8 },
  dag: {
    width: 64,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: Farver.kort,
    borderWidth: 1,
    borderColor: Farver.kant,
  },
  dagValgt: { backgroundColor: Farver.tekst, borderColor: Farver.tekst },
  dagUge: { fontSize: 12, color: Farver.daempet },
  dagUgeValgt: { color: Farver.paaMoerkDaempet },
  dagNummer: { ...tal, fontSize: 17, fontWeight: '600', color: Farver.tekst, marginTop: 4 },
  dagNummerValgt: { color: Farver.paaMoerk },
  dagMaaned: { fontSize: 11, color: Farver.svag },
  tidGitter: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tid: {
    minWidth: 76,
    flexGrow: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: Farver.kort,
    borderWidth: 1,
    borderColor: Farver.kant,
  },
  tidValgt: { backgroundColor: Farver.tekst, borderColor: Farver.tekst },
  tidOptaget: { opacity: 0.35 },
  tidTekst: { ...tal, fontSize: 15, fontWeight: '500', color: Farver.tekst },
  tidTekstValgt: { fontWeight: '600', color: Farver.paaMoerk },

  // --- Bundlinje og tal -------------------------------------------------------
  bund: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: Farver.streg,
    backgroundColor: Farver.baggrund,
  },
  statRaekke: { flexDirection: 'row', paddingVertical: 16 },
  statFelt: { flex: 1, alignItems: 'center', borderRightWidth: 1, borderRightColor: Farver.streg },
  statFeltSidst: { borderRightWidth: 0 },
  statVaerdi: { ...tal, fontSize: 16, fontWeight: '600', color: Farver.tekst },
  statNavn: { fontSize: 12, color: Farver.daempet, marginTop: 4 },

  // --- Kamera ---------------------------------------------------------------
  kameraContainer: { flex: 1, backgroundColor: Farver.sort },
  kameraTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  kameraBund: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingBottom: 36,
    gap: 16,
  },
  kameraKnap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  udloeser: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: Farver.paaMoerk,
    alignItems: 'center',
    justifyContent: 'center',
  },
  udloeserIndre: { width: 60, height: 60, borderRadius: 30, backgroundColor: Farver.paaMoerk },
  kameraTekst: { color: Farver.paaMoerk, fontSize: 14, fontWeight: '600' },
  miniature: { width: 72, height: 72, borderRadius: 12 },
  // Tomt felt til at tilføje et referencebillede
  miniatureTilfoej: {
    ...stencil,
    width: 72,
    height: 72,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // --- Landkort -------------------------------------------------------------
  landkort: { flex: 1 },
  landkortPositionKnap: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Farver.kort,
    alignItems: 'center',
    justifyContent: 'center',
    ...skygge,
  },

  // --- Login ----------------------------------------------------------------
  authIndhold: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  authLogo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Farver.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  // --- Bookinger ------------------------------------------------------------
  naesteBooking: {
    backgroundColor: Farver.tekst,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  naesteBookingDato: { ...tal, fontSize: 24, lineHeight: 32, fontWeight: '600', color: Farver.paaMoerk },
  naesteBookingTekst: { fontSize: 14, lineHeight: 20, color: Farver.paaMoerkDaempet, marginTop: 4 },
  naesteBookingStreg: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Farver.paaMoerkFlade,
  },
  naesteBookingKnap: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Farver.paaMoerkStreg,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  naesteBookingKnapTekst: { fontSize: 14, fontWeight: '600', color: Farver.paaMoerk },
  faneRaekke: {
    flexDirection: 'row',
    gap: 24,
    borderBottomWidth: 1,
    borderBottomColor: Farver.kant,
    marginBottom: 20,
  },
  // -1 så den aktive streg ligger oven på grundlinjen
  fane: { paddingBottom: 12, marginBottom: -1 },
  faneAktiv: { borderBottomWidth: 2, borderBottomColor: Farver.tekst },
  faneTekst: { fontSize: 15, color: Farver.daempet },
  faneTekstAktiv: { fontWeight: '600', color: Farver.tekst },
  tomTilstand: { paddingVertical: 40, alignItems: 'center' },
  // Tatovørens svar, citeret med en streg i siden
  citat: {
    fontSize: 15,
    lineHeight: 22,
    color: Farver.broedtekst,
    borderLeftWidth: 2,
    borderLeftColor: Farver.kant,
    paddingLeft: 12,
  },

  // --- Udbydersiden ---------------------------------------------------------
  dagFri: { opacity: 0.45 },
  dagPrik: { width: 6, height: 6, borderRadius: 3, marginTop: 4, backgroundColor: Farver.accent },
  dagPrikAfventer: { backgroundColor: Farver.advarsel },
  dagPrikTom: { backgroundColor: 'transparent' },
  planRaekke: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 4,
  },
  planTid: { ...tal, width: 48, fontSize: 15, fontWeight: '600', color: Farver.tekst },
  // En ledig tid er et tomt felt — stencil-stregen
  planFelt: {
    ...stencil,
    flex: 1,
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  planBekraeftet: { backgroundColor: Farver.accentLys, borderColor: Farver.accentLys, borderStyle: 'solid' },
  planAfventer: { backgroundColor: Farver.advarselLys, borderColor: Farver.advarselLys, borderStyle: 'solid' },
  planOptaget: { backgroundColor: Farver.streg, borderColor: Farver.streg, borderStyle: 'solid' },
  knapRaekke: { flexDirection: 'row', gap: 12 },

  // --- Beskeder -------------------------------------------------------------
  // Prikken betyder "ny besked", i samme farve som tallet på fanerne
  ulaestPrik: { width: 8, height: 8, borderRadius: 4, backgroundColor: Farver.advarsel },
  bobleRaekke: { alignItems: 'flex-start', marginBottom: 12 },
  bobleRaekkeMin: { alignItems: 'flex-end' },
  boble: {
    maxWidth: '82%',
    backgroundColor: Farver.kort,
    borderWidth: 1,
    borderColor: Farver.kant,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  bobleMin: {
    backgroundColor: Farver.tekst,
    borderColor: Farver.tekst,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 4,
  },
  bobleTekst: { fontSize: 16, lineHeight: 22, color: Farver.tekst },
  bobleTekstMin: { color: Farver.paaMoerk },
  bobleTid: { ...tal, fontSize: 12, color: Farver.svag, marginTop: 4, marginHorizontal: 4 },
  beskedFelt: {
    flex: 1,
    maxHeight: 120,
    minHeight: 44,
    backgroundColor: Farver.kort,
    borderWidth: 1,
    borderColor: Farver.kant,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    fontSize: 16,
    color: Farver.tekst,
  },
  sendKnap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Farver.tekst,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // --- Portfolio ------------------------------------------------------------
  fliseGitter: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  heroBillede: { width: '100%', height: 240, backgroundColor: Farver.streg },
  portfolioBillede: { width: '100%', aspectRatio: 1, borderRadius: 12, backgroundColor: Farver.streg },
  kortBillede: { width: '100%', aspectRatio: 1.4, borderRadius: 12, backgroundColor: Farver.streg },
  heletMaerke: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(26,25,24,0.72)',
  },
  heletMaerkeLille: { top: 4, left: 4, paddingVertical: 2, paddingHorizontal: 4, borderRadius: 4 },
  heletMaerkeTekst: { fontSize: 12, fontWeight: '600', color: Farver.paaMoerk },
  heletMaerkeTekstLille: { fontSize: 11 },
  // I billedvinduet står mærket i teksten under billedet, ikke oven på det
  heletMaerkeITekst: { position: 'relative', top: 0, left: 0, alignSelf: 'flex-start' },
  tilfoejFelt: {
    ...stencil,
    aspectRatio: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  nytBillede: { width: '100%', aspectRatio: 1, borderRadius: 16, backgroundColor: Farver.streg },
  billedeVindue: { flex: 1, backgroundColor: Farver.sort },
  billedeVindueTop: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 16, paddingTop: 8 },
  billedeStort: { flex: 1, width: '100%' },
  billedeVindueTekst: { fontSize: 16, lineHeight: 22, color: Farver.paaMoerk },
  billedeVindueDato: { fontSize: 13, color: Farver.paaMoerkDaempet },

  // --- Nærmeste tatovør på kortet --------------------------------------------
  naermesteBoks: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: Farver.kort,
    borderRadius: 16,
    padding: 16,
    ...skygge,
  },
  findNaermesteKnap: {
    position: 'absolute',
    left: 16,
    right: 76,
    bottom: 24,
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: Farver.tekst,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    ...skygge,
  },
  findNaermesteTekst: { fontSize: 15, fontWeight: '600', color: Farver.paaMoerk },
});
