import {
  CameraView,
  CameraType,
  useCameraPermissions,
  BarcodeScanningResult,
} from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRef, useState } from 'react';

export default function App() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraOpen, setCameraOpen] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [barcodeValue, setBarcodeValue] = useState<string | null>(null);

  // stop multiple scans in a row by using a cooldown flag
  const scanCooldownRef = useRef(false);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          Tarvitaan lupa kameran käyttöön viivakoodien lukemista varten
        </Text>
        <Button onPress={requestPermission} title="Anna lupa" />
        <StatusBar style="auto" />
      </View>
    );
  }

  function openCamera() {
    setScanned(false);
    setBarcodeValue(null);
    scanCooldownRef.current = false;
    setCameraOpen(true);
  }

  function closeCamera() {
    setCameraOpen(false);
    setScanned(false);
    setBarcodeValue(null);
    scanCooldownRef.current = false;
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  }

  function handleBarcodeScanned(result: BarcodeScanningResult) {
    if (scanned || scanCooldownRef.current) return;
    scanCooldownRef.current = true;
    setScanned(true);
    setBarcodeValue(result.data);
  }

  function resetScanner() {
    setBarcodeValue(null);
    setScanned(false);

    // set a cooldown to prevent immediate re-scanning
    setTimeout(() => {
      scanCooldownRef.current = false;
    }, 800);
  }

  if (!cameraOpen) {
    return (
      <View style={styles.startContainer}>
        <Text style={styles.startTitle}>EAN Barcode Scanner</Text>
        <TouchableOpacity style={styles.primaryButton} onPress={openCamera}>
          <Text style={styles.primaryButtonText}>Start Camera</Text>
        </TouchableOpacity>
        {barcodeValue && (
          <Text style={styles.lastCodeText}>Last code: {barcodeValue}</Text>
        )}
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        onCameraReady={() => console.log('Camera ready')}
        onMountError={(e) => console.log('Mount error:', e)}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8'],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />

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
        <TouchableOpacity style={styles.button} onPress={closeCamera}>
          <Text style={styles.text}>Close</Text>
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
  startContainer: {
    flex: 1,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  startTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 10,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  lastCodeText: {
    color: '#d1d5db',
    fontSize: 16,
    marginTop: 16,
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
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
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
    paddingVertical: 10,
    paddingHorizontal: 18,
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
    justifyContent: 'space-around',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 24,
  },
  button: {
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
})