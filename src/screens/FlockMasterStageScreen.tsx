// src/screens/FlockMasterStageScreen.tsx
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import * as FileSystem from 'expo-file-system/legacy';

const CSV_FILE_NAME = 'flock_master_stage.csv';

// handle `string | null` type for documentDirectory
const DOCUMENT_DIR = FileSystem.documentDirectory || FileSystem.cacheDirectory || '';
const CSV_FILE_PATH = DOCUMENT_DIR + CSV_FILE_NAME;

type FlockFormValues = {
  flockNo: string;
  flockName: string;
  chickShedNo: string;
  volume: string;
  inceptedDate: string;
  initialCount: string;
  currentStatus: string;
};

const csvEscape = (value: string) => {
  if (!value) return '';
  let v = value.replace(/"/g, '""');
  if (/[",\n]/.test(v)) v = `"${v}"`;
  return v;
};

const ensureCsvWithHeader = async () => {
  const info = await FileSystem.getInfoAsync(CSV_FILE_PATH);
  if (!info.exists) {
    const header =
      'FLOCK_NO,FLOCK_NAME,CHICK_SHED_NO,VOLUME,INCEPTED_DATE,INITIAL_COUNT,CURRENT_STATUS\n';

    await FileSystem.writeAsStringAsync(CSV_FILE_PATH, header, {
      encoding: FileSystem.EncodingType.UTF8,
    });
  }
};

const appendRowToCsv = async (values: FlockFormValues) => {
  await ensureCsvWithHeader();

  const row =
    [
      values.flockNo,
      csvEscape(values.flockName),
      values.chickShedNo,
      values.volume,
      values.inceptedDate,
      values.initialCount,
      csvEscape(values.currentStatus),
    ].join(',') + '\n';

  // read current file
  const existing = await FileSystem.readAsStringAsync(CSV_FILE_PATH, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  // write back with new row appended
  await FileSystem.writeAsStringAsync(CSV_FILE_PATH, existing + row, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  console.log('CSV saved at:', CSV_FILE_PATH);
};

const FlockMasterStageScreen: React.FC = () => {
  const [values, setValues] = useState<FlockFormValues>({
    flockNo: '',
    flockName: '',
    chickShedNo: '',
    volume: '',
    inceptedDate: '',
    initialCount: '',
    currentStatus: '',
  });

  const handleChange = (field: keyof FlockFormValues, value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (
      !values.flockNo ||
      !values.flockName ||
      !values.chickShedNo ||
      !values.volume ||
      !values.inceptedDate ||
      !values.initialCount ||
      !values.currentStatus
    ) {
      Alert.alert('Validation', 'Please fill all fields before submitting.');
      return;
    }

    try {
      await appendRowToCsv(values);
      Alert.alert('Success', 'Entry saved to CSV successfully.');

      setValues({
        flockNo: '',
        flockName: '',
        chickShedNo: '',
        volume: '',
        inceptedDate: '',
        initialCount: '',
        currentStatus: '',
      });
    } catch (error) {
      console.error('Error saving CSV:', error);
      Alert.alert('Error', 'Failed to save entry to CSV.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Flock Master Stage</Text>

          <View style={styles.field}>
            <Text style={styles.label}>FLOCK_NO</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={values.flockNo}
              onChangeText={text => handleChange('flockNo', text)}
              placeholder="Enter flock number"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>FLOCK_NAME</Text>
            <TextInput
              style={styles.input}
              value={values.flockName}
              onChangeText={text => handleChange('flockName', text)}
              placeholder="Enter flock name"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>CHICK_SHED_NO</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={values.chickShedNo}
              onChangeText={text => handleChange('chickShedNo', text)}
              placeholder="Enter chick shed number"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>VOLUME</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={values.volume}
              onChangeText={text => handleChange('volume', text)}
              placeholder="Enter volume"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>INCEPTED_DATE</Text>
            <TextInput
              style={styles.input}
              value={values.inceptedDate}
              onChangeText={text => handleChange('inceptedDate', text)}
              placeholder="YYYY-MM-DD"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>INITIAL_COUNT</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={values.initialCount}
              onChangeText={text => handleChange('initialCount', text)}
              placeholder="Enter initial count"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>CURRENT_STATUS</Text>
            <TextInput
              style={styles.input}
              value={values.currentStatus}
              onChangeText={text => handleChange('currentStatus', text)}
              placeholder="e.g. ACTIVE / TRANSFERRED"
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Save Entry</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default FlockMasterStageScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#f3f4f6',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  field: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#f9fafb',
  },
  button: {
    marginTop: 24,
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
