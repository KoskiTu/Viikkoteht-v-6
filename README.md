# Viikkoteht 6 — EAN Barcode Scanner

React Native- ja Expo-sovellus, jolla luetaan EAN-viivakoodeja (EAN-13 / EAN-8) puhelimen kameralla ja näytetään luettu koodi numeromuodossa.

## Ominaisuudet

- Kameran käyttöluvan pyytäminen (`useCameraPermissions`)
- Kameran käynnistäminen erillisestä napista (`Start Camera`) ja sulkeminen (`Close`)
- Etukameran ja takakameran välillä vaihtaminen (`Flip Camera`)
- EAN-viivakoodien skannaus `CameraView`-komponentilla (`onBarcodeScanned`)
- Luetun viivakoodin näyttäminen numeromuodossa sekä uudelleenskannaus (`SCAN AGAIN`)

## Teknologiat

- React Native & TypeScript
- Expo & `expo-camera`
- Expo Go (testaus fyysisellä Android-laitteella)

## Asennus ja käynnistys

1. Asenna riippuvuudet projektin juuressa:

```bash
npm install
```
2. Käynnistä kehityspalvelin
    npx expo start

3. Avaa sovellus puhelimen Expo Go -sovelluksella skannaamalla QR-koodi tai yhdistämällä samaan verkkoon.