import React, { useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Canvas, Path, Skia, SkPath, useTouchHandler } from '@shopify/react-native-skia';

const COLORS = ['#111827', '#ef4444', '#3b82f6', '#10b981', '#f59e0b'];

type Stroke = {
  path: SkPath;
  color: string;
  strokeWidth: number;
};

export default function DrawingCanvas() {
  const [paths, setPaths] = useState<Stroke[]>([]);
  const [color, setColor] = useState(COLORS[0]);
  const [strokeWidth, setStrokeWidth] = useState(6);
  const currentPath = useRef<SkPath | null>(null);

  const touchHandler = useTouchHandler({
    onStart: ({ x, y }) => {
      const path = Skia.Path.Make();
      path.moveTo(x, y);
      currentPath.current = path;
      setPaths((prev) => [...prev, { path, color, strokeWidth }]);
    },
    onActive: ({ x, y }) => {
      currentPath.current?.lineTo(x, y);
    },
    onEnd: () => {
      currentPath.current = null;
    },
  });

  const palette = useMemo(
    () =>
      COLORS.map((item) => (
        <TouchableOpacity
          key={item}
          onPress={() => setColor(item)}
          style={[styles.swatch, { backgroundColor: item }, color === item && styles.swatchActive]}
        />
      )),
    [color],
  );

  return (
    <View style={styles.container}>
      <Canvas style={styles.canvas} onTouch={touchHandler}>
        {paths.map((stroke, index) => (
          <Path
            key={`${stroke.color}-${index}`}
            path={stroke.path}
            color={stroke.color}
            style="stroke"
            strokeWidth={stroke.strokeWidth}
            strokeJoin="round"
            strokeCap="round"
          />
        ))}
      </Canvas>
      <View style={styles.toolbar}>
        <View style={styles.palette}>{palette}</View>
        <View style={styles.controls}>
          <TouchableOpacity onPress={() => setStrokeWidth(4)} style={styles.controlButton}>
            <Text>Fino</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setStrokeWidth(8)} style={styles.controlButton}>
            <Text>Médio</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setStrokeWidth(12)} style={styles.controlButton}>
            <Text>Grosso</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setPaths((prev) => prev.slice(0, -1))} style={styles.controlButton}>
            <Text>Undo</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  canvas: {
    height: 320,
    backgroundColor: '#f9fafb',
  },
  toolbar: {
    padding: 12,
  },
  palette: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  swatch: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  swatchActive: {
    borderColor: '#111827',
  },
  controls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  controlButton: {
    backgroundColor: '#f3f4f6',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
});
