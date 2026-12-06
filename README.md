# Piggy Bank – Expense and Income Manager

**C346 Mobile App Development – CA1: List App Prototype**
Khaing Khant Zaw (25038301)

<p align="center">
  <img src="assets/icon.png" width="120" alt="Piggy Bank icon"/>
</p>

## Description

Piggy Bank is a React Native (Expo) app that helps a student keep track of money coming in and going out. Every item is an **Income** or an **Expense** with a dollar amount, a date and an optional note and photo. The **Summary** screen adds up all incomes and expenses and tells the user whether they have a **surplus** or a **deficit**. A friendly piggy-bank mascot reacts to what the user does.

---

## Feature highlights

**Core (CA1 requirements)**
- **List View** – a `SectionList` that groups items into **Income** (green) and **Expense** (red) sections
- **Multiple screens with navigation** – Home, Add, Edit and Summary, using a Stack Navigator
- **Add, edit and delete** items, with input checks and a "Are you sure?" confirmation before deleting
- **Summary button** on the main screen – total income, total expense and the overall surplus/deficit
- **StyleSheets and Flexbox** on every screen

**Additional features**
1. **Saved data (AsyncStorage)** – items are kept after the app is closed (`getItem` + `JSON.parse` to load, `JSON.stringify` + `setItem` to save)
2. **Calendar date picker** – `@react-native-community/datetimepicker`, defaults to today
3. **Optional note** – only shown when it is not empty
4. **Optional photo** – `expo-image-picker` to choose and crop a photo (e.g. a receipt), shown as a thumbnail
5. **Mascot pop-ups** – a reusable `MascotPopup` component built with `Modal` shows a different mascot after adding, saving and deleting
6. **Balance banner and mood mascot** – live balance on Home; happy or worried mascot on Summary
7. **Money theme** – emerald and gold colours, themed header (`screenOptions`), back arrow instead of Cancel buttons
8. **App icon and splash screen** – set in `app.json`

---

## Screenshots

### Before – basic requirements (built with the lesson materials)

| Home | Add Item | Date picker |
|:---:|:---:|:---:|
| <img src="screenshots/before/1_home.png" width="220"/> | <img src="screenshots/before/2_add.png" width="220"/> | <img src="screenshots/before/3_datepicker.png" width="220"/> |

| Edit Item | Delete confirmation | Summary – deficit | Summary – surplus |
|:---:|:---:|:---:|:---:|
| <img src="screenshots/before/4_edit.png" width="180"/> | <img src="screenshots/before/5_delete.png" width="180"/> | <img src="screenshots/before/6_summary_deficit.png" width="180"/> | <img src="screenshots/before/7_summary_surplus.png" width="180"/> |

### After – final design with additional features

| Home | Add Item (with photo) | Date picker |
|:---:|:---:|:---:|
| <img src="screenshots/after/1_home.png" width="220"/> | <img src="screenshots/after/2_add.png" width="220"/> | <img src="screenshots/after/3_datepicker.png" width="220"/> |

| "Added" pop-up | Home with photo thumbnail | Edit Item | "Saved" pop-up |
|:---:|:---:|:---:|:---:|
| <img src="screenshots/after/4_popup_added.png" width="180"/> | <img src="screenshots/after/5_home_with_item.png" width="180"/> | <img src="screenshots/after/6_edit.png" width="180"/> | <img src="screenshots/after/7_popup_saved.png" width="180"/> |

| Delete confirmation | "Deleted" pop-up | Summary – deficit | Summary – surplus |
|:---:|:---:|:---:|:---:|
| <img src="screenshots/after/8_delete_confirm.png" width="180"/> | <img src="screenshots/after/8b_popup_deleted.png" width="180"/> | <img src="screenshots/after/9_summary_deficit.png" width="180"/> | <img src="screenshots/after/10_summary_surplus.png" width="180"/> |

---

## How to run

```bash
npm install
npx expo start
```
Then press **a** to open it on an Android emulator, or scan the QR code with **Expo Go**.

---

## How to use the app

| Screen | What you can do |
|---|---|
| **Home** | See your current balance and all items in two sections. Tap an item to edit it. |
| **+ Add Item** | Choose Income or Expense, enter a description and amount, pick a date (defaults to today), and optionally add a note and a photo. |
| **Edit Item** | Change any field, change or remove the photo, **Save**, or **Delete** (asks "Are you sure?" first). |
| **Summary** | Shows total income, total expense and the overall **Surplus** (green) or **Deficit** (red). |

Tap the **<** arrow at the top-left to go back without saving.
Input checks: the description cannot be empty and the amount must be a number above 0.

---

## Files

| File | Purpose |
|---|---|
| `App.js` | Starts the app and shows `Navigation` |
| `Navigation.js` | Stack Navigator and header theme |
| `Data.js` | Sample data used the first time the app runs |
| `Home.js` | Balance banner, Add/Summary buttons, SectionList |
| `Add.js` | Add form, input checks, `formatDate` and `pickPhoto` helpers |
| `Edit.js` | Edit form, Save and Delete |
| `Summary.js` | Totals and surplus/deficit result |
| `components/MascotPopup.js` | Reusable mascot pop-up (`Modal`) |
| `assets/mascot/` | Mascot pictures |
| `screenshots/` | Screenshots used in this README |

## Libraries

React Navigation (native-stack), `@react-native-picker/picker`, `@react-native-community/datetimepicker`, `@react-native-async-storage/async-storage`, `expo-image-picker`, `expo-splash-screen`.

Mascot images were generated with ChatGPT.
