import { CameraView, CameraType, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [facing, setFacing] = useState<CameraType>('back')
  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState(false)
  const [barcodeValue, setBarcodeValue] = useState<string | null>(null)

  if(!permission){
    return <View style={styles.container} />
  }

  if(!permission.granted){
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
        <StatusBar style="auto" />
      </View>
    )
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  }

  function handleBarCodeScanned(result: BarcodeScanningResult) {
    if (scanned) return
    setScanned(true)
    setBarcodeValue(result.data)
  }

  function resetScanner() {
    setScanned(false)
    setBarcodeValue(null)
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing}
      onCameraReady={() => console.log('Camera ready!')}
      onMountError={(error) => console.error('Camera mount error:', error)}
      barcodeScannerSettings={{ 
        barcodeTypes: ['ean13', 'ean8'],
      }}
      onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}/>

      {barcodeValue && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>Barcode: {barcodeValue}</Text>
          <TouchableOpacity style={styles.scanAgainButton} onPress={resetScanner}>
            <Text style={styles.scanAgainText}>SCAN AGAIN</Text>
          </TouchableOpacity>
        </View>
      )}

<View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.text}>Flip Camera</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  permissionContainer: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  permissionText: {
    textAlign: 'center',
    paddingBottom: 12,
    fontSize: 16,
  },
  camera: {
    ...StyleSheet.absoluteFill,
  },
  resultBox: {
    position: 'absolute',
    bottom: 130,
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  resultText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  scanAgainButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  scanAgainText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});
