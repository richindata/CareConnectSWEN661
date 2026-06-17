import { View, Text, Switch, StyleSheet } from 'react-native';

type Props = {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

export default function Toggle({ label, value, onChange }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch value={value} onValueChange={onChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  label: {
    fontSize: 18,
  },
});
