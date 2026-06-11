import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

const MONTHS = [
  "May 2026",
  "Jun 2026",
  "Jul 2026",
  "Aug 2026",
  "Sep 2026",
  "Oct 2026",
  "Nov 2026",
  "Dec 2026",
  "Jan 2027",
  "Feb 2027",
  "Mar 2027",
  "Apr 2027"
];

const SECTION_OPTIONS = [
  "Income",
  "Housing",
  "Transportation",
  "Food",
  "Insurance",
  "Personal",
  "Entertainment",
  "Savings",
  "Business",
  "Credit Cards"
];

const CATEGORY_OPTIONS = {
  Income: ["Main Job", "Side Income", "Other Income"],
  Housing: ["Rent / Mortgage", "Electric", "Gas", "Water / Trash", "Internet"],
  Transportation: ["Truck Payment", "Gas / Fuel", "Insurance", "Maintenance"],
  Food: ["Groceries", "Restaurants / Fast Food"],
  Insurance: ["Life Insurance", "Health Insurance"],
  Personal: ["Phone", "Clothing", "Haircuts"],
  Entertainment: ["Streaming", "Fun Money"],
  Savings: ["Emergency Fund", "Investments"],
  Business: ["Marketing", "Leads", "Software"],
  "Credit Cards": [
    "Capital One Platinum",
    "Capital One T-Mobile",
    "Mission Lane",
    "Imagine",
    "Verve",
    "Merrick",
    "BrightWay One Main",
    "Aspire",
    "Destiny",
    "Premier Bank",
    "SchoolsFirst",
    "Credit Card 12",
    "Credit Card 13",
    "Credit Card 14",
    "Credit Card 15"
  ]
};

const DUE_DATE_OPTIONS = [
  "No date",
  "1st",
  "2nd",
  "3rd",
  "4th",
  "5th",
  "6th",
  "7th",
  "8th",
  "9th",
  "10th",
  "11th",
  "12th",
  "13th",
  "14th",
  "15th",
  "16th",
  "17th",
  "18th",
  "19th",
  "20th",
  "21st",
  "22nd",
  "23rd",
  "24th",
  "25th",
  "26th",
  "27th",
  "28th",
  "29th",
  "30th",
  "31st"
];

const SEED_ROWS = [
  ["Income", "Main Job", [0, 2641, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Income", "Side Income", [0, 1100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Income", "Other Income", Array(12).fill(0)],
  ["Housing", "Rent / Mortgage", [0, 800, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Housing", "Electric", [0, 185, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Housing", "Gas", Array(12).fill(0)],
  ["Housing", "Water / Trash", Array(12).fill(0)],
  ["Housing", "Internet", [0, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Transportation", "Truck Payment", Array(12).fill(0)],
  ["Transportation", "Gas / Fuel", [0, 400, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Transportation", "Insurance", [139.61, 140.83, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Transportation", "Maintenance", Array(12).fill(0)],
  ["Food", "Groceries", [0, 150, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Food", "Restaurants / Fast Food", [0, 150, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Insurance", "Life Insurance", [0, 200, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Insurance", "Health Insurance", Array(12).fill(0)],
  ["Personal", "Phone", [0, 250, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Personal", "Clothing", Array(12).fill(0)],
  ["Personal", "Haircuts", [0, 40, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Entertainment", "Streaming", Array(12).fill(0)],
  ["Entertainment", "Fun Money", [0, 300, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Savings", "Emergency Fund", [0, 300, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Savings", "Investments", Array(12).fill(0)],
  ["Business", "Marketing", [0, 200, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Business", "Leads", Array(12).fill(0)],
  ["Business", "Software", [0, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Capital One Platinum", [0, 50, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Capital One T-Mobile", [0, 29, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Mission Lane", [0, 25, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Imagine", [0, 25, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Verve", [0, 45, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Merrick", [0, 35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "BrightWay One Main", [0, 25, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Aspire", [0, 44, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Destiny", [0, 46, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Premier Bank", [0, 30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "SchoolsFirst", [0, 25, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  ["Credit Cards", "Credit Card 12", Array(12).fill(0)],
  ["Credit Cards", "Credit Card 13", Array(12).fill(0)],
  ["Credit Cards", "Credit Card 14", Array(12).fill(0)],
  ["Credit Cards", "Credit Card 15", Array(12).fill(0)]
];

const SEED_CARDS = [
  ["Capital One Platinum", 746.39, 28.99, "5th", 50, ""],
  ["Capital One T-Mobile", 455.66, 28.99, "9th", 29, ""],
  ["Mission Lane", 244.22, 33.24, "1st", 25, ""],
  ["Imagine", 617.13, 36, "4th", 25, ""],
  ["Verve", 399.23, 35.9, "8th", 45, ""],
  ["Merrick", 456.5, 29.2, "16th", 35, ""],
  ["BrightWay One Main", 282.14, 0, "25th", 25, ""],
  ["Aspire", 654.39, 36, "4th", 44, ""],
  ["Destiny", 972.22, 35.9, "2nd", 46, ""],
  ["Premier Bank", 30, 0, "", 0, ""],
  ["SchoolsFirst", 451.25, 0, "23rd", 25, ""],
  ["Credit Card 12", 0, 0, "", 0, ""],
  ["Credit Card 13", 0, 0, "", 0, ""],
  ["Credit Card 14", 0, 0, "", 0, ""],
  ["Credit Card 15", 0, 0, "", 0, ""]
];

const STORAGE_KEY = "budgetflow-native-v1";

function starterData() {
  return {
    planName: "12 Month Budget Master",
    rows: SEED_ROWS.map((row, index) => ({
      id: `row-${index}`,
      section: row[0],
      category: row[1],
      amounts: row[2],
      notes: ""
    })),
    cards: SEED_CARDS.map((card, index) => ({
      id: `card-${index}`,
      name: card[0],
      balance: card[1],
      rate: card[2],
      due: card[3],
      payment: card[4],
      notes: card[5]
    }))
  };
}

function currency(value) {
  const number = Number(value) || 0;
  return number.toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
  });
}

function parseNumber(value) {
  const parsed = Number.parseFloat(String(value || "").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function sectionColor(section) {
  const colors = {
    Income: "#14A673",
    Housing: "#41536B",
    Transportation: "#1769FF",
    Food: "#E44D8F",
    Insurance: "#526579",
    Personal: "#E44D8F",
    Entertainment: "#745CF5",
    Savings: "#00A6C8",
    Business: "#745CF5",
    "Credit Cards": "#F2A91D"
  };
  return colors[section] || "#1769FF";
}

function totalsForMonth(rows, monthIndex) {
  return rows.reduce(
    (totals, row) => {
      const amount = Number(row.amounts[monthIndex]) || 0;
      if (row.section === "Income") {
        totals.income += amount;
      } else {
        totals.expense += amount;
        if (row.section === "Credit Cards") totals.cards += amount;
      }
      return totals;
    },
    { income: 0, expense: 0, cards: 0 }
  );
}

function OptionField({ label, value, options, onSelect, compact = false }) {
  const [open, setOpen] = useState(false);

  return (
    <View style={[styles.fieldBlock, compact && styles.compactField]}>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.optionButton} onPress={() => setOpen(true)}>
        <Text style={styles.optionText}>{value || "Select"}</Text>
        <Text style={styles.optionIcon}>v</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.modalShade}>
          <View style={styles.optionSheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>{label}</Text>
              <Pressable onPress={() => setOpen(false)} style={styles.closeButton}>
                <Text style={styles.closeText}>Done</Text>
              </Pressable>
            </View>
            <ScrollView>
              {options.map((option) => (
                <Pressable
                  key={option}
                  style={[styles.optionRow, option === value && styles.optionRowActive]}
                  onPress={() => {
                    onSelect(option === "No date" ? "" : option);
                    setOpen(false);
                  }}
                >
                  <Text style={[styles.optionRowText, option === value && styles.optionRowTextActive]}>
                    {option}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function TextField({ label, value, onChangeText, keyboardType = "default", multiline = false, placeholder = "", compact = false }) {
  return (
    <View style={[styles.fieldBlock, compact && styles.compactField]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={String(value ?? "")}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        multiline={multiline}
        placeholder={placeholder}
        placeholderTextColor="#8B95A7"
        style={[styles.input, multiline && styles.textArea]}
      />
    </View>
  );
}

export default function App() {
  const [screen, setScreen] = useState("overview");
  const [monthIndex, setMonthIndex] = useState(1);
  const [data, setData] = useState(starterData());
  const [budgetSearch, setBudgetSearch] = useState("");
  const [cardSearch, setCardSearch] = useState("");
  const [sortCards, setSortCards] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored) setData(JSON.parse(stored));
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, loaded]);

  const monthTotals = useMemo(() => totalsForMonth(data.rows, monthIndex), [data.rows, monthIndex]);
  const annualLeft = useMemo(
    () =>
      MONTHS.reduce((sum, _month, index) => {
        const totals = totalsForMonth(data.rows, index);
        return sum + totals.income - totals.expense;
      }, 0),
    [data.rows]
  );
  const sectionTotals = useMemo(() => {
    const map = new Map();
    data.rows.forEach((row) => {
      map.set(row.section, (map.get(row.section) || 0) + (Number(row.amounts[monthIndex]) || 0));
    });
    return Array.from(map.entries());
  }, [data.rows, monthIndex]);

  function updateRow(id, patch) {
    setData((current) => ({
      ...current,
      rows: current.rows.map((row) => (row.id === id ? { ...row, ...patch } : row))
    }));
  }

  function updateAmount(id, rawValue) {
    setData((current) => ({
      ...current,
      rows: current.rows.map((row) => {
        if (row.id !== id) return row;
        const nextAmounts = [...row.amounts];
        nextAmounts[monthIndex] = parseNumber(rawValue);
        return { ...row, amounts: nextAmounts };
      })
    }));
  }

  function updateCard(id, patch) {
    setData((current) => ({
      ...current,
      cards: current.cards.map((card) => (card.id === id ? { ...card, ...patch } : card))
    }));
  }

  function addBudgetRow() {
    setData((current) => ({
      ...current,
      rows: [
        {
          id: `row-${Date.now()}`,
          section: "Income",
          category: "New Budget Field",
          amounts: Array(12).fill(0),
          notes: ""
        },
        ...current.rows
      ]
    }));
    setScreen("budget");
  }

  function addCard() {
    setData((current) => ({
      ...current,
      cards: [
        {
          id: `card-${Date.now()}`,
          name: "New Credit Card",
          balance: 0,
          rate: 0,
          due: "",
          payment: 0,
          notes: ""
        },
        ...current.cards
      ]
    }));
    setScreen("cards");
  }

  function resetData() {
    Alert.alert("Reset BudgetFlow?", "This restores the original sheet values on this device.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reset",
        style: "destructive",
        onPress: () => setData(starterData())
      }
    ]);
  }

  async function exportData() {
    const message = JSON.stringify(data, null, 2);
    await Share.share({ title: "BudgetFlow Data", message });
  }

  const filteredRows = data.rows.filter((row) =>
    `${row.section} ${row.category} ${row.notes}`.toLowerCase().includes(budgetSearch.toLowerCase())
  );
  let filteredCards = data.cards.filter((card) =>
    `${card.name} ${card.due} ${card.notes}`.toLowerCase().includes(cardSearch.toLowerCase())
  );
  if (sortCards) filteredCards = [...filteredCards].sort((a, b) => Number(b.balance) - Number(a.balance));
  const maxBalance = Math.max(1, ...data.cards.map((card) => Number(card.balance) || 0));

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.app}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>$</Text>
            </View>
            <View style={styles.brandCopy}>
              <Text style={styles.title}>BudgetFlow</Text>
              <Text style={styles.subtitle}>{data.planName}</Text>
            </View>
            <Text style={styles.saved}>Saved</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {screen === "overview" && (
            <>
              <View style={styles.hero}>
                <Text style={styles.heroLabel}>Money left over</Text>
                <Text style={styles.heroValue}>{currency(monthTotals.income - monthTotals.expense)}</Text>
                <Text style={styles.heroSub}>{MONTHS[monthIndex]} snapshot</Text>
              </View>

              <View style={styles.metricGrid}>
                <Metric label="Income" value={currency(monthTotals.income)} tone="#14A673" />
                <Metric label="Expenses" value={currency(monthTotals.expense)} tone="#E44D8F" />
                <Metric label="Cards" value={currency(monthTotals.cards)} tone="#F2A91D" />
                <Metric label="Annual left" value={currency(annualLeft)} tone="#1769FF" />
              </View>

              <SectionHeader title="Month Control" subtitle="Choose the active month." />
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.monthStrip}>
                {MONTHS.map((month, index) => (
                  <Pressable
                    key={month}
                    style={[styles.monthButton, index === monthIndex && styles.monthButtonActive]}
                    onPress={() => setMonthIndex(index)}
                  >
                    <Text style={[styles.monthText, index === monthIndex && styles.monthTextActive]}>
                      {month.replace(" ", "\n")}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>

              <SectionHeader title="Section Totals" subtitle="Tap edit to jump into a section." />
              {sectionTotals.map(([section, total]) => (
                <View key={section} style={styles.card}>
                  <View style={styles.cardRow}>
                    <View>
                      <Text style={[styles.pill, { backgroundColor: sectionColor(section) }]}>{section}</Text>
                      <Text style={styles.cardValue}>{currency(total)}</Text>
                    </View>
                    <Pressable
                      style={styles.secondaryButton}
                      onPress={() => {
                        setBudgetSearch(section);
                        setScreen("budget");
                      }}
                    >
                      <Text style={styles.secondaryButtonText}>Edit</Text>
                    </Pressable>
                  </View>
                </View>
              ))}
            </>
          )}

          {screen === "budget" && (
            <>
              <SectionHeader
                title="Budget Inputs"
                subtitle="Every amount, category, section, and note is editable."
                actionLabel="Add"
                onAction={addBudgetRow}
              />
              <OptionField label="Active Month" value={MONTHS[monthIndex]} options={MONTHS} onSelect={(month) => setMonthIndex(MONTHS.indexOf(month))} />
              <TextField label="Search" value={budgetSearch} onChangeText={setBudgetSearch} placeholder="Search budget fields" />
              {filteredRows.map((row) => (
                <View key={row.id} style={styles.card}>
                  <OptionField
                    label="Section"
                    value={row.section}
                    options={SECTION_OPTIONS}
                    onSelect={(section) => updateRow(row.id, { section })}
                  />
                  <OptionField
                    label="Category Suggestions"
                    value={row.category}
                    options={[...(CATEGORY_OPTIONS[row.section] || []), "Custom"]}
                    onSelect={(category) => {
                      if (category !== "Custom") updateRow(row.id, { category });
                    }}
                  />
                  <TextField label="Category / Account" value={row.category} onChangeText={(category) => updateRow(row.id, { category })} />
                  <TextField
                    label={MONTHS[monthIndex]}
                    value={row.amounts[monthIndex] ? String(row.amounts[monthIndex]) : ""}
                    onChangeText={(amount) => updateAmount(row.id, amount)}
                    keyboardType="decimal-pad"
                    placeholder="0.00"
                  />
                  <TextField label="Notes" value={row.notes} onChangeText={(notes) => updateRow(row.id, { notes })} multiline placeholder="Notes" />
                </View>
              ))}
            </>
          )}

          {screen === "cards" && (
            <>
              <SectionHeader title="Credit Cards" subtitle="All card details are editable." actionLabel="Add" onAction={addCard} />
              <TextField label="Search" value={cardSearch} onChangeText={setCardSearch} placeholder="Search cards" />
              <Pressable style={styles.sortButton} onPress={() => setSortCards((value) => !value)}>
                <Text style={styles.sortText}>{sortCards ? "Manual order" : "Sort by balance"}</Text>
              </Pressable>
              {filteredCards.map((card) => (
                <View key={card.id} style={styles.card}>
                  <TextField label="Card Name" value={card.name} onChangeText={(name) => updateCard(card.id, { name })} />
                  <View style={styles.twoCol}>
                    <TextField compact label="Balance" value={card.balance ? String(card.balance) : ""} onChangeText={(balance) => updateCard(card.id, { balance: parseNumber(balance) })} keyboardType="decimal-pad" placeholder="0.00" />
                    <TextField compact label="Rate %" value={card.rate ? String(card.rate) : ""} onChangeText={(rate) => updateCard(card.id, { rate: parseNumber(rate) })} keyboardType="decimal-pad" placeholder="0.00" />
                    <OptionField compact label="Due Date" value={card.due || "No date"} options={DUE_DATE_OPTIONS} onSelect={(due) => updateCard(card.id, { due })} />
                    <TextField compact label="Min Payment" value={card.payment ? String(card.payment) : ""} onChangeText={(payment) => updateCard(card.id, { payment: parseNumber(payment) })} keyboardType="decimal-pad" placeholder="0.00" />
                  </View>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${Math.min(100, ((Number(card.balance) || 0) / maxBalance) * 100)}%` }]} />
                  </View>
                  <TextField label="Notes" value={card.notes} onChangeText={(notes) => updateCard(card.id, { notes })} multiline placeholder="Notes" />
                </View>
              ))}
            </>
          )}

          {screen === "tools" && (
            <>
              <SectionHeader title="Tools" subtitle="Device data, export, and reset controls." />
              <View style={styles.card}>
                <TextField label="Plan Name" value={data.planName} onChangeText={(planName) => setData((current) => ({ ...current, planName }))} />
                <Pressable style={styles.primaryButton} onPress={exportData}>
                  <Text style={styles.primaryButtonText}>Export JSON Backup</Text>
                </Pressable>
                <Pressable style={styles.dangerButton} onPress={resetData}>
                  <Text style={styles.dangerButtonText}>Reset to Sheet Values</Text>
                </Pressable>
              </View>
            </>
          )}
        </ScrollView>

        <View style={styles.nav}>
          {[
            ["overview", "Overview"],
            ["budget", "Budget"],
            ["cards", "Cards"],
            ["tools", "Tools"]
          ].map(([key, label]) => (
            <Pressable key={key} style={[styles.navButton, screen === key && styles.navButtonActive]} onPress={() => setScreen(key)}>
              <Text style={[styles.navText, screen === key && styles.navTextActive]}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

function Metric({ label, value, tone }) {
  return (
    <View style={[styles.metric, { borderTopColor: tone }]}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

function SectionHeader({ title, subtitle, actionLabel, onAction }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionTitleWrap}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Text style={styles.sectionSubtitle}>{subtitle}</Text>
      </View>
      {actionLabel && (
        <Pressable style={styles.addButton} onPress={onAction}>
          <Text style={styles.addButtonText}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0D0D0D"
  },
  app: {
    flex: 1,
    backgroundColor: "#141414"
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: Platform.OS === "android" ? 18 : 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#2E2E2E",
    backgroundColor: "#1A1A1A"
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#C9A227",
    borderWidth: 2,
    borderColor: "#E8C84A"
  },
  logoText: {
    color: "#1A1400",
    fontWeight: "900",
    fontSize: 22
  },
  brandCopy: {
    flex: 1
  },
  title: {
    color: "#C9A227",
    fontSize: 19,
    fontWeight: "900"
  },
  subtitle: {
    color: "#888888",
    fontSize: 12,
    marginTop: 2
  },
  saved: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    overflow: "hidden",
    color: "#C9A227",
    backgroundColor: "#2A2200",
    fontSize: 12,
    fontWeight: "800"
  },
  content: {
    padding: 16,
    paddingBottom: 112
  },
  hero: {
    borderRadius: 8,
    padding: 18,
    backgroundColor: "#1A1200",
    borderWidth: 1,
    borderColor: "#C9A227",
    shadowColor: "#C9A227",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8
  },
  heroLabel: {
    color: "#C9A227",
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  heroValue: {
    color: "#E8C84A",
    fontSize: 44,
    fontWeight: "900",
    marginVertical: 8
  },
  heroSub: {
    color: "#9A8040",
    fontSize: 14,
    fontWeight: "700"
  },
  metricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 12
  },
  metric: {
    width: "48.5%",
    minHeight: 88,
    borderTopWidth: 4,
    borderRadius: 8,
    backgroundColor: "#1E1E1E",
    padding: 12,
    borderWidth: 1,
    borderColor: "#2E2E2E"
  },
  metricLabel: {
    color: "#888888",
    fontSize: 11,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  metricValue: {
    color: "#C9A227",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 8
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 22,
    marginBottom: 10
  },
  sectionTitleWrap: {
    flex: 1
  },
  sectionTitle: {
    color: "#E8E8E8",
    fontSize: 17,
    fontWeight: "900"
  },
  sectionSubtitle: {
    color: "#666666",
    fontSize: 12,
    marginTop: 3
  },
  addButton: {
    minHeight: 42,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#C9A227"
  },
  addButtonText: {
    color: "#1A1400",
    fontWeight: "900"
  },
  monthStrip: {
    gap: 8,
    paddingBottom: 4
  },
  monthButton: {
    width: 82,
    minHeight: 52,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1E1E1E",
    borderWidth: 1,
    borderColor: "#333333"
  },
  monthButtonActive: {
    backgroundColor: "#C9A227",
    borderColor: "#C9A227"
  },
  monthText: {
    color: "#888888",
    textAlign: "center",
    fontSize: 12,
    fontWeight: "900"
  },
  monthTextActive: {
    color: "#1A1400"
  },
  card: {
    backgroundColor: "#1E1E1E",
    borderWidth: 1,
    borderColor: "#2E2E2E",
    borderRadius: 8,
    padding: 13,
    marginBottom: 10
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12
  },
  pill: {
    alignSelf: "flex-start",
    color: "#FFFFFF",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 7,
    overflow: "hidden",
    fontSize: 11,
    fontWeight: "900"
  },
  cardValue: {
    color: "#C9A227",
    fontSize: 22,
    fontWeight: "900",
    marginTop: 8
  },
  secondaryButton: {
    minHeight: 42,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#2A2A2A",
    borderWidth: 1,
    borderColor: "#3A3A3A"
  },
  secondaryButtonText: {
    color: "#C9A227",
    fontWeight: "900"
  },
  fieldBlock: {
    marginBottom: 10
  },
  compactField: {
    width: "48%"
  },
  label: {
    color: "#888888",
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 6,
    textTransform: "uppercase"
  },
  input: {
    minHeight: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333333",
    backgroundColor: "#252525",
    color: "#E8E8E8",
    paddingHorizontal: 12,
    fontSize: 15,
    fontWeight: "700"
  },
  textArea: {
    minHeight: 76,
    paddingTop: 11,
    textAlignVertical: "top"
  },
  optionButton: {
    minHeight: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333333",
    backgroundColor: "#252525",
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  optionText: {
    color: "#E8E8E8",
    fontSize: 15,
    fontWeight: "800"
  },
  optionIcon: {
    color: "#888888",
    fontSize: 14,
    fontWeight: "900"
  },
  modalShade: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.7)"
  },
  optionSheet: {
    maxHeight: "72%",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    padding: 14,
    backgroundColor: "#1E1E1E"
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10
  },
  sheetTitle: {
    color: "#E8E8E8",
    fontSize: 18,
    fontWeight: "900"
  },
  closeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#2A2200"
  },
  closeText: {
    color: "#C9A227",
    fontWeight: "900"
  },
  optionRow: {
    minHeight: 48,
    borderRadius: 8,
    justifyContent: "center",
    paddingHorizontal: 12,
    marginBottom: 6,
    backgroundColor: "#252525"
  },
  optionRowActive: {
    backgroundColor: "#C9A227"
  },
  optionRowText: {
    color: "#E8E8E8",
    fontSize: 15,
    fontWeight: "800"
  },
  optionRowTextActive: {
    color: "#1A1400"
  },
  twoCol: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 10
  },
  progressTrack: {
    height: 9,
    borderRadius: 99,
    overflow: "hidden",
    backgroundColor: "#2A2A2A",
    marginBottom: 12
  },
  progressFill: {
    height: 9,
    borderRadius: 99,
    backgroundColor: "#C9A227"
  },
  sortButton: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#C9A227",
    marginBottom: 10
  },
  sortText: {
    color: "#1A1400",
    fontWeight: "900"
  },
  primaryButton: {
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#C9A227",
    marginTop: 6
  },
  primaryButtonText: {
    color: "#1A1400",
    fontWeight: "900"
  },
  dangerButton: {
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#2A1A1A",
    borderWidth: 1,
    borderColor: "#5A2020",
    marginTop: 10
  },
  dangerButtonText: {
    color: "#DC3F4D",
    fontWeight: "900"
  },
  nav: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 12,
    flexDirection: "row",
    gap: 6,
    padding: 6,
    borderRadius: 8,
    backgroundColor: "#1A1A1A",
    borderWidth: 1,
    borderColor: "#2E2E2E",
    shadowColor: "#000000",
    shadowOpacity: 0.5,
    shadowRadius: 22,
    elevation: 12
  },
  navButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center"
  },
  navButtonActive: {
    backgroundColor: "#C9A227"
  },
  navText: {
    color: "#666666",
    fontSize: 12,
    fontWeight: "900"
  },
  navTextActive: {
    color: "#1A1400"
  }
});
