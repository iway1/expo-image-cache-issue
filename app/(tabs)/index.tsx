import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

import { useRef, useState } from "react";

export default function HomeScreen() {
  const [changing, setChanging] = useState(false);
  const iRef = useRef(0);
  const timeoutRef = useRef(null as null | NodeJS.Timeout);

  return (
    <View style={{ flex: 1, justifyContent: "center" }}>
      {!changing &&
        new Array(10).fill(0).map((_, i) => {
          return (
            <Image
              key={i}
              source={{
                uri: "https://picsum.photos/" + (200 + iRef.current++),
              }}
              cachePolicy={"memory"}
              style={{ width: 200, height: 200, position: "absolute" }}
              contentFit="contain"
            />
          );
        })}

      <Pressable
        onPress={() => {
          clearTimeout(timeoutRef.current ?? undefined);
          setChanging(true);
          timeoutRef.current = setTimeout(() => {
            setChanging(false);
          }, 100);
        }}
      >
        <Text>Change</Text>
      </Pressable>
    </View>
  );
}
