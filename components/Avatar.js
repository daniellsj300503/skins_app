// Avatar med initialer. Tonen skifter med indeks, så to personer ved siden
// af hinanden ikke er ens.

import React from 'react';
import { View, Text } from 'react-native';
import { GlobalStyle as GS, AvatarToner } from '../styles/GlobalStyle';

export default function Avatar({ initialer, stoerrelse = 48, indeks = 0 }) {
  const tone = AvatarToner[indeks % AvatarToner.length];
  return (
    <View style={[GS.avatar, {
      width: stoerrelse, height: stoerrelse, borderRadius: stoerrelse / 2, backgroundColor: tone.baggrund,
    }]}>
      <Text style={[GS.avatarTekst, { fontSize: stoerrelse * 0.32, color: tone.tekst }]}>{initialer}</Text>
    </View>
  );
}
