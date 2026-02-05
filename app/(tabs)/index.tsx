import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from 'react'

type Snack = {
  snackName: string
  snackPrice: string
}

export default function Home({ navigation }: any) {

  const [allSnack, setAllSnack] = useState<Snack[]>([])

  useEffect(() => {
    loadSnack()
  }, [])

  async function loadSnack() {
    const data = await AsyncStorage.getItem("snack")
    if (data) {
      setAllSnack(JSON.parse(data))
    }
  }

  async function removeSnack(index: number) {
    const newSnack = allSnack.filter((_, i) => i !== index)
    setAllSnack(newSnack)
    await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
  }

  return (
    <View style={styles.container}>

      {/* Header */}
      <Text style={styles.title}>🍿 Snack App</Text>
      <Text style={styles.subTitle}>จัดการรายการขนมของคุณ</Text>

      {/* Menu */}
      <View style={styles.menuContainer}>
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => navigation.navigate("Add")}
        >
          <Text style={styles.menuIcon}>➕</Text>
          <Text style={styles.menuText}>เพิ่มขนม</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuCard}>
          <Text style={styles.menuIcon}>📋</Text>
          <Text style={styles.menuText}>รายการขนม</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={allSnack}
        keyExtractor={(_, i) => i.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.name}>{item.snackName}</Text>
              <Text style={styles.price}>💰 {item.snackPrice} บาท</Text>
            </View>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => removeSnack(index)}
            >
              <Text style={styles.deleteText}>ลบ</Text>
            </TouchableOpacity>
          </View>
        )}
      />

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 15,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#0F172A",
  },

  subTitle: {
    textAlign: "center",
    color: "#64748B",
    marginBottom: 20,
  },

  menuContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  menuCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  menuIcon: {
    fontSize: 30,
    marginBottom: 10,
  },

  menuText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E293B",
  },

  price: {
    fontSize: 16,
    color: "#475569",
  },

  deleteBtn: {
    backgroundColor: "#EF4444",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },

  deleteText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});



