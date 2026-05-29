import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Settings, 
  X,
  Calculator as CalcIcon,
  Sparkles,
  Filter,
  Calendar as CalIcon,
  Edit2,
  Trash2,
  PieChart as PieIcon,
  Home as HomeIcon,
  CircleDollarSign,
  Sun,
  Moon,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  Copy,
  FolderPlus,
  ArrowRight,
  RefreshCw,
  Clock,
  Download,
  Upload
} from 'lucide-react';

// === TRANSLATIONS FOR EXCELLENT LOCALIZATION ===
const translations = {
  bn: {
    title: "টাকাট্র্যাকার প্রো",
    subTitle: "আপনার নিজস্ব আর্থিক সহকারী",
    version: "v2.5",
    en: "EN",
    bn: "বাংলা",
    totalSpendLabel: "মোট খরচ",
    totalIncomeLabel: "মোট আয়",
    currentBalanceLabel: "মোট সঞ্চয়",
    monthlyLabel: "এই মাসের হিসেব",
    weeklyLabel: "এই সপ্তাহের খরচ",
    limitLabel: "মাসিক বাজেট লক্ষ্য",
    budgetRemaining: "বাকি বাজেট",
    alertLabel: "সতর্কতা!",
    categoriesBreakdown: "খরচের খাত বিভাগ",
    recentTransactions: "সাম্প্রতিক লেনদেন সমূহ",
    viewAll: "সব দেখুন",
    miniCalc: "স্মার্ট ক্যালকুলেটর",
    calcHistoryLabel: "হিসাবের ইতিহাস",
    clearHistory: "পরিষ্কার করুন",
    devProfile: "ক্রিয়েটর প্রোফাইল",
    devName: "মোঃ তানিম ইকবাল",
    devEmail: "tamimjobs01@gmail.com",
    profile: "প্রোফাইল",
    settings: "সেটিংস ও ডাটা সুরক্ষা",
    dataMgmt: "ডাটা ব্যাকআপ ও রিস্টোর",
    exportJson: "ব্যাকআপ ফাইল ডাউনলোড করুন (.json)",
    importJson: "ব্যাকআপ ফাইল আপলোড করুন (.json)",
    monthlyTipTitle: "স্মার্ট বাজেট বিশ্লেষণ",
    addExpense: "নতুন হিসাব যোগ করুন",
    editExpense: "লেনদেনটি এডিট করুন",
    titlePlaceholder: "যেমন: বাজার খরচ, বেতন, ইন্টারনেট পেমেন্ট",
    amountPlaceholder: "টাকার পরিমাণ (৳)",
    categoryLabel: "ক্যাটাগরি",
    dateLabel: "তারিখ বাছাই করুন",
    typeLabel: "লেনদেনের প্রকৃতি",
    income: "আয় (Income)",
    expense: "খরচ (Expense)",
    noteLabel: "নোট (ঐচ্ছিক)",
    notePlaceholder: "যেমন: ধানমন্ডি সুপারশপ থেকে",
    cancel: "বাতিল",
    save: "কালেক্ট করুন",
    edit: "সংশোধন",
    delete: "অপসারণ",
    emptyTransactions: "কোনো লেনদেনের হিসাব লিপিবদ্ধ নেই!",
    successExport: "আপনার চমৎকার ব্যাকআপটি ডাউনলোড করা হয়েছে!",
    successImport: "ব্যাকআপ থেকে ডেটা সফলভাবে রিস্টোর করা হয়েছে!",
    invalidImport: "অবৈধ ব্যাকআপ ফাইল। সঠিক ফর্ম্যাটে চেষ্টা করুন।",
    budgetTipNormal: "চমৎকার! আপনার খরচ বাজেটের সঠিক নিয়ন্ত্রণে রয়েছে।",
    budgetTipWarning: "সতর্ক থাকুন, আপনি মাসিক বাজেটের ৭৫% খরচ করে ফেলেছেন!",
    budgetTipDanger: "বিপদসীমা! আপনি মাসিক বাজেট অতিক্রম করেছেন। সাশ্রয়ী হোন।",
    customCategoryTitle: "নতুন কাস্টম ক্যাটাগরি",
    categoryNameLabel: "ক্যাটাগরির নাম",
    categoryIconLabel: "আইকন (Emoji) সিলেক্ট করুন",
    categoryColorLabel: "রঙ (Color) সিলেক্ট করুন",
    colorRed: "লাল",
    colorBlue: "নীল",
    colorGreen: "সবুজ",
    colorOrange: "কমলা",
    colorPurple: "বেগুনী",
    colorTeal: "টিয়াল",
    submitCategory: "ক্যাটাগরি তৈরি করুন",
    emptyHistory: "কোনো হিসেব গণনা করা হয়নি"
  },
  en: {
    title: "TakaTracker Pro",
    subTitle: "Your Smart Pocket Companion",
    version: "v2.5",
    en: "EN",
    bn: "বাংলা",
    totalSpendLabel: "Total Expense",
    totalIncomeLabel: "Total Income",
    currentBalanceLabel: "Current Balance",
    monthlyLabel: "This Month",
    weeklyLabel: "This Week",
    limitLabel: "Monthly Budget Target",
    budgetRemaining: "Budget Remaining",
    alertLabel: "Warning!",
    categoriesBreakdown: "Expense Category Metrics",
    recentTransactions: "Recent Ledger History",
    viewAll: "View All Ledger",
    miniCalc: "Smart Calculator",
    calcHistoryLabel: "Calculation History",
    clearHistory: "Clear Log",
    devProfile: "Creator Profile",
    devName: "Md. Tanim Iqbal",
    devEmail: "tamimjobs01@gmail.com",
    profile: "Profile",
    settings: "Settings & Personalization",
    dataMgmt: "Data Export & Import",
    exportJson: "Download Backup File (.json)",
    importJson: "Upload Backup File (.json)",
    monthlyTipTitle: "Financial Behavior Index",
    addExpense: "Add Transaction Records",
    editExpense: "Modify Transaction Record",
    titlePlaceholder: "e.g., Office Lunch, Project Salary, Wifi Bill",
    amountPlaceholder: "Amount (৳)",
    categoryLabel: "Category",
    dateLabel: "Choose Transaction Date",
    typeLabel: "Transaction Type",
    income: "Income",
    expense: "Expense",
    noteLabel: "Short Note (Optional)",
    notePlaceholder: "e.g., Purchased from local outlet",
    cancel: "Cancel",
    save: "Record Transaction",
    edit: "Edit",
    delete: "Delete",
    emptyTransactions: "No economic transactions written yet!",
    successExport: "Your backup has been securely exported!",
    successImport: "Backup restored with zero errors!",
    invalidImport: "Incorrect configuration file.",
    budgetTipNormal: "Excellent! Your pocket speed is perfectly within boundaries.",
    budgetTipWarning: "Heads up! You have reached 75% of your desired budget limit.",
    budgetTipDanger: "Alert! Monthly target exceeded. Minimize redundant luxury spendings.",
    customCategoryTitle: "Define Custom Category",
    categoryNameLabel: "Category Name",
    categoryIconLabel: "Choose Emoji",
    categoryColorLabel: "Choose Theme Color",
    colorRed: "Red",
    colorBlue: "Blue",
    colorGreen: "Green",
    colorOrange: "Orange",
    colorPurple: "Purple",
    colorTeal: "Teal",
    submitCategory: "Add Category",
    emptyHistory: "No calculations computed yet"
  }
};

// Types & Interfaces
interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: string; // Dynamic
  date: string;
  type: 'income' | 'expense';
  note?: string;
}

interface Category {
  id: string;
  emoji: string;
  titleEn: string;
  titleBn: string;
  color: string;
}

interface CalcRecord {
  id: string;
  formula: string;
  result: string;
  timestamp: string;
}

const DEFAULT_CATEGORIES: Category[] = [
  { id: 'food', emoji: '🍔', titleEn: 'Food & Dining', titleBn: 'খাদ্য ও রেস্টুরেন্ট', color: '#EF4444' },
  { id: 'shopping', emoji: '🛍️', titleEn: 'Shopping', titleBn: 'শপিং ও কেনাকাটা', color: '#3B82F6' },
  { id: 'bills', emoji: '⚡', titleEn: 'Utilities & Bills', titleBn: 'বিদ্যুৎ ও অন্য বিল', color: '#10B981' },
  { id: 'transport', emoji: '🚕', titleEn: 'Transport & Fuel', titleBn: 'যাতায়াত ও ভাড়া', color: '#F59E0B' },
  { id: 'entertainment', emoji: '🍿', titleEn: 'Entertainment', titleBn: 'বিনোদন ও আড্ডা', color: '#8B5CF6' },
  { id: 'health', emoji: '💊', titleEn: 'Healthcare & Meds', titleBn: 'ওষুধ ও চিকিৎসা', color: '#EC4899' },
  { id: 'salary', emoji: '💼', titleEn: 'Salary & Grant', titleBn: 'বেতন বা সম্মানী', color: '#14B8A6' },
  { id: 'others', emoji: '🏷️', titleEn: 'Others & Misc', titleBn: 'অন্যান্য খরচ', color: '#6B7280' }
];

export default function App() {
  // --- STATES & THEMES ---
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('taka_tracker_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [lang, setLang] = useState<'bn' | 'en'>(() => {
    const stored = localStorage.getItem('taka_tracker_lang');
    return (stored === 'bn' || stored === 'en') ? stored : 'bn';
  });

  // Load custom + default categories
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('taka_custom_categories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_CATEGORIES;
      }
    }
    return DEFAULT_CATEGORIES;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const stored = localStorage.getItem('taka_tracker_txs');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [];
      }
    }
    // High-quality localized initial data
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400 * 1000).toISOString().split('T')[0];
    return [
      { id: 't-1', title: 'ফ্রিল্যান্সিং প্রোজেক্ট বেতন', amount: 52000, category: 'salary', date: today, type: 'income', note: 'ইউআই ইউএক্স ডিজাইন বিল' },
      { id: 't-2', title: 'কাঁচাবাজার ও গ্রোসারি', amount: 3800, category: 'food', date: today, type: 'expense', note: 'গুলশান কাঁচাবাজার থেকে' },
      { id: 't-3', title: 'বিদ্যুৎ ও ওয়াইফাই বিল', amount: 1560, category: 'bills', date: today, type: 'expense', note: 'অপটিক্যাল ফাইবার সংযোগ' },
      { id: 't-4', title: 'নতুন শার্ট ও প্যান্ট', amount: 2400, category: 'shopping', date: yesterday, type: 'expense', note: 'আড়ং শোরুম' },
      { id: 't-5', title: 'উবার সিএনজি ভাড়া', amount: 450, category: 'transport', date: yesterday, type: 'expense' }
    ];
  });

  const [budget, setBudget] = useState<number>(() => {
    const stored = localStorage.getItem('taka_tracker_budget_target');
    return stored ? Number(stored) : 30000;
  });

  // Active Screen states: 'home', 'ledger', 'calculator'
  // Since user wants Home, Expense, Add Button, Calculator, we manage activeTab.
  // Add Button can show in a prominent drawer / custom interface screen immediately!
  const [activeTab, setActiveTab] = useState<'home' | 'ledger' | 'add' | 'calculator'>('home');

  // Modal dialog states
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCategoryCreatorOpen, setIsCategoryCreatorOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  // Custom Category form state
  const [customCatName, setCustomCatName] = useState('');
  const [customCatEmoji, setCustomCatEmoji] = useState('🎁');
  const [customCatColor, setCustomCatColor] = useState('#D97706');

  // Transaction Record addition / modifications
  const [formTitle, setFormTitle] = useState('');
  const [formAmount, setFormAmount] = useState('');
  const [formCategory, setFormCategory] = useState<string>('food');
  const [formDate, setFormDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [formType, setFormType] = useState<'income' | 'expense'>('expense');
  const [formNote, setFormNote] = useState('');

  // Built-in beautiful Calendar active month & year view parameters
  const [calMonth, setCalMonth] = useState<number>(new Date().getMonth());
  const [calYear, setCalYear] = useState<number>(new Date().getFullYear());
  const [isCalPopupOpen, setIsCalPopupOpen] = useState(false);

  // Safe Calculator state with detailed log hist
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [calcFormula, setCalcFormula] = useState('');
  const [calcClearOnNext, setCalcClearOnNext] = useState(false);
  const [calcHistory, setCalcHistory] = useState<CalcRecord[]>(() => {
    const saved = localStorage.getItem('taka_calc_history');
    return saved ? JSON.parse(saved) : [
      { id: 'ch-1', formula: '45000 - 3200 - 1500', result: '40300', timestamp: '12:04 PM' },
      { id: 'ch-2', formula: '120 * 8.5', result: '1020', timestamp: '11:15 AM' }
    ];
  });

  // Simple copy states
  const [copyFeedback, setCopyFeedback] = useState(false);

  // Notification Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter state for transaction grid
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');

  // Sync settings with body dark tag classes on change
  useEffect(() => {
    const rootEl = document.documentElement;
    if (theme === 'dark') {
      rootEl.classList.add('dark');
    } else {
      rootEl.classList.remove('dark');
    }
    localStorage.setItem('taka_tracker_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('taka_tracker_txs', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('taka_tracker_budget_target', budget.toString());
  }, [budget]);

  useEffect(() => {
    localStorage.setItem('taka_tracker_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('taka_custom_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('taka_calc_history', JSON.stringify(calcHistory));
  }, [calcHistory]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Safe Math metrics calculations
  const totalIncome = transactions
    .filter(item => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter(item => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);

  const currentBalance = totalIncome - totalExpense;

  const currentMonthExpense = transactions
    .filter(item => item.type === 'expense')
    .reduce((sum, item) => {
      const currentMonthStr = new Date().toISOString().substring(0, 7); // YYYY-MM
      return item.date.startsWith(currentMonthStr) ? sum + item.amount : sum;
    }, 0);

  const currentWeekExpense = transactions
    .filter(item => item.type === 'expense')
    .reduce((sum, item) => {
      const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      return new Date(item.date).getTime() >= sevenDaysAgo ? sum + item.amount : sum;
    }, 0);

  const percentSpent = Math.min(100, Math.round((currentMonthExpense / budget) * 100) || 0);
  const budgetLeft = budget - currentMonthExpense;

  // Custom Category builder
  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCatName.trim()) {
      showToast(lang === 'bn' ? "ক্যাটাগরির একটি নাম লিখুন!" : "Please provide a valid category name.");
      return;
    }
    const newId = 'custom_' + Date.now().toString();
    const newCategory: Category = {
      id: newId,
      emoji: customCatEmoji,
      titleEn: customCatName.trim(),
      titleBn: customCatName.trim(),
      color: customCatColor
    };
    setCategories(prev => [...prev, newCategory]);
    setFormCategory(newId);
    showToast(lang === 'bn' ? "নতুন ক্যাটাগরি যুক্ত করা হয়েছে!" : "Custom category added successfully!");
    setCustomCatName('');
    setIsCategoryCreatorOpen(false);
  };

  // Internal custom calendar day grid computation
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonthIndex = (month: number, year: number) => {
    return new Date(year, month, 1).getDay(); // 0 is Sunday
  };

  const daysGrid: (number | null)[] = [];
  const daysInMonth = getDaysInMonth(calMonth, calYear);
  const firstDayWeeklyIndex = getFirstDayOfMonthIndex(calMonth, calYear);

  // Fill in prefix blanks of previous month
  for (let i = 0; i < firstDayWeeklyIndex; i++) {
    daysGrid.push(null);
  }
  // Fill in active month days
  for (let d = 1; d <= daysInMonth; d++) {
    daysGrid.push(d);
  }

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear(prev => prev + 1);
    } else {
      setCalMonth(prev => prev + 1);
    }
  };

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear(prev => prev - 1);
    } else {
      setCalMonth(prev => prev - 1);
    }
  };

  const selectDay = (day: number) => {
    const formattedMonth = String(calMonth + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    setFormDate(`${calYear}-${formattedMonth}-${formattedDay}`);
    setIsCalPopupOpen(false);
  };

  const monthNamesEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const monthNamesBn = ["জানুয়ারী", "ফেব্রুয়ারী", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];

  // Record Transaction form processing
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formAmount || isNaN(Number(formAmount)) || Number(formAmount) <= 0) {
      showToast(lang === 'bn' ? "দয়া করে সঠিক নাম এবং পেমেন্ট টাইপ করুন!" : "Please write a valid description and numerical amount.");
      return;
    }

    if (editingTx) {
      // Modify
      setTransactions(prev => prev.map(item => item.id === editingTx.id ? {
        ...item,
        title: formTitle.trim(),
        amount: Number(formAmount),
        category: formCategory,
        date: formDate,
        type: formType,
        note: formNote.trim() || undefined
      } : item));
      showToast(lang === 'bn' ? "লেনদেনটি সফলভাবে এডিট করা হয়েছে!" : "Transaction successfully updated!");
    } else {
      // Add
      const newTx: Transaction = {
        id: 'tx_' + Date.now().toString(),
        title: formTitle.trim(),
        amount: Number(formAmount),
        category: formCategory,
        date: formDate,
        type: formType,
        note: formNote.trim() || undefined
      };
      setTransactions(prev => [newTx, ...prev]);
      showToast(lang === 'bn' ? "নতুন হিসাবটি জমা তালিকায় যুক্ত হয়েছে!" : "New transaction added into records!");
    }

    // Reset fields & transition to home screen
    setFormTitle('');
    setFormAmount('');
    setFormNote('');
    setEditingTx(null);
    setActiveTab('home');
  };

  // Triggering values
  const triggerEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setFormTitle(tx.title);
    setFormAmount(tx.amount.toString());
    setFormCategory(tx.category);
    setFormDate(tx.date);
    setFormType(tx.type);
    setFormNote(tx.note || '');
    
    // Set internal calendar initial position
    try {
      const parsedDate = new Date(tx.date);
      if (!isNaN(parsedDate.getTime())) {
        setCalMonth(parsedDate.getMonth());
        setCalYear(parsedDate.getFullYear());
      }
    } catch(err) {}

    setActiveTab('add');
  };

  const cancelEditMode = () => {
    setEditingTx(null);
    setFormTitle('');
    setFormAmount('');
    setFormNote('');
    setActiveTab('home');
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(item => item.id !== id));
    showToast(lang === 'bn' ? "লেনদেনটি চিরতরে মুছে ফেলা হয়েছে!" : "Transaction removed from history database.");
  };

  // Direct export/imports
  const handleExportData = () => {
    const dataObj = { transactions, budget, categories, calcHistory };
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(dataObj, null, 2));
    const downloadLink = document.createElement('a');
    downloadLink.setAttribute('href', dataUri);
    downloadLink.setAttribute('download', `takatracker_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    showToast(translations[lang].successExport);
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const reader = new FileReader();
    const files = e.target.files;
    if (!files || files.length === 0) return;

    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed) {
          if (Array.isArray(parsed.transactions)) {
            setTransactions(parsed.transactions);
          }
          if (parsed.budget) {
            setBudget(Number(parsed.budget));
          }
          if (Array.isArray(parsed.categories)) {
            setCategories(parsed.categories);
          }
          if (Array.isArray(parsed.calcHistory)) {
            setCalcHistory(parsed.calcHistory);
          }
          showToast(translations[lang].successImport);
        } else {
          showToast(translations[lang].invalidImport);
        }
      } catch (err) {
        showToast(translations[lang].invalidImport);
      }
    };
    reader.readAsText(files[0]);
    e.target.value = '';
  };

  // Mini Calculator inputs
  const handleCalcClick = (val: string) => {
    if (val === 'C') {
      setCalcDisplay('0');
      setCalcFormula('');
      return;
    }

    if (val === '=') {
      try {
        const cleanFormula = calcFormula.replace(/×/g, '*').replace(/÷/g, '/');
        if (!cleanFormula) return;
        // Evaluate the formula
        // eslint-disable-next-line no-new-func
        const evaluated = Function(`"use strict"; return (${cleanFormula})`)();
        const resultFormatted = Number(evaluated).toFixed(0);
        
        // Add to calculation logging history
        const timestamp = new Date().toLocaleTimeString(lang === 'bn' ? 'bn-BD' : 'en-US', {
          hour: '2-digit',
          minute: '2-digit'
        });
        const newRecord: CalcRecord = {
          id: 'cr_' + Date.now().toString(),
          formula: calcFormula,
          result: resultFormatted,
          timestamp
        };
        setCalcHistory(prev => [newRecord, ...prev].slice(0, 30)); // limit to last 30 logs
        
        setCalcDisplay(Number(resultFormatted).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US'));
        setCalcClearOnNext(true);
      } catch (err) {
        setCalcDisplay('Error');
        setCalcClearOnNext(true);
      }
      return;
    }

    if (['+', '-', '×', '÷'].includes(val)) {
      setCalcFormula(prev => prev + ' ' + val + ' ');
      setCalcClearOnNext(false);
      return;
    }

    if (calcClearOnNext) {
      setCalcDisplay(val);
      setCalcFormula(val);
      setCalcClearOnNext(false);
    } else {
      setCalcDisplay(prev => prev === '0' ? val : prev + val);
      setCalcFormula(prev => prev + val);
    }
  };

  const copyCreatorEmail = () => {
    navigator.clipboard.writeText('tamimjobs01@gmail.com');
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
    showToast(lang === 'bn' ? "ইমেইলটি ক্লিপবোর্ডে কপি করা হয়েছে!" : "Creator email copied to clipboard!");
  };

  // Map category identification to dynamic entities
  const getCategoryDetails = (id: string): Category => {
    const found = categories.find(c => c.id === id);
    if (found) return found;
    return { id: 'unknown', emoji: '⚙️', titleEn: 'Miscellaneous', titleBn: 'অন্যান্য খাত', color: '#6B7280' };
  };

  const formatCurrencyValue = (num: number) => {
    const isNegative = num < 0;
    const valueStr = Math.abs(num).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', {
      maximumFractionDigits: 0
    });
    return (isNegative ? '-' : '') + '৳' + valueStr;
  };

  // Statistics calculation
  const categoryStats = categories.map(cat => {
    const total = transactions
      .filter(tx => tx.category === cat.id && tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0);
    const percentage = totalExpense > 0 ? Math.round((total / totalExpense) * 100) : 0;
    return {
      cat,
      total,
      percentage
    };
  }).filter(stat => stat.total > 0).sort((a, b) => b.total - a.total);

  // Filters for dynamic search listing
  const filteredLedger = transactions.filter(tx => {
    const matchesCategory = selectedCategoryFilter === 'all' || tx.category === selectedCategoryFilter;
    const matchesType = selectedTypeFilter === 'all' || tx.type === selectedTypeFilter;
    return matchesCategory && matchesType;
  });

  const t = translations[lang];

  return (
    <div className={`w-full min-h-screen font-sans antialiased text-slate-800 dark:text-slate-100 flex flex-col justify-start items-center relative overflow-x-hidden ${theme === 'dark' ? 'bg-[#06090D]' : 'bg-[#EAEFF4]'}`}>
      
      {/* Toast Alert Header */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 dark:bg-slate-800/95 border-2 border-amber-500 text-amber-500 rounded-2xl py-3 px-6 shadow-2xl flex items-center gap-3 animate-fade-in max-w-sm">
          <Sparkles className="w-4.5 h-4.5 text-amber-500 animate-spin" />
          <span className="text-xs font-black tracking-wide">{toastMessage}</span>
        </div>
      )}

      {/* Main Container Wrapper */}
      <div className="w-full max-w-md mx-auto bg-white dark:bg-[#0A0F14] min-h-screen flex flex-col justify-between shadow-2xl relative pb-24 border-2 border-gray-200 dark:border-slate-800/80 overflow-y-auto rounded-none sm:rounded-3xl sm:my-3">
        
        {/* TOP BAR WITH CONTROLS */}
        <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0A0F14]/95 backdrop-blur-md px-4 py-3.5 border-b-2 border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-tr from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg border-2 border-amber-300">
              <span className="text-black font-extrabold text-base tracking-tighter">৳</span>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <h1 className="text-sm font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-none">{t.title}</h1>
                <span className="text-[8px] font-black tracking-widest text-[#F59E0B] px-1 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">{t.version}</span>
              </div>
              <p className="text-[8px] text-amber-500 uppercase tracking-widest font-black font-mono mt-0.5">{t.subTitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Native Switch Language button */}
            <button 
              onClick={() => setLang(prev => prev === 'bn' ? 'en' : 'bn')}
              className="bg-slate-100 hover:bg-slate-200 dark:bg-[#121921] border-2 border-slate-200 dark:border-slate-800 text-[10px] font-black tracking-wider text-slate-700 dark:text-gray-300 px-2 py-1 rounded-xl transition-all"
              title="Change Language"
            >
              {lang === 'bn' ? 'EN' : 'বাংলা'}
            </button>

            {/* Dark Mode and Light Mode Dynamic Toggle */}
            <button 
              onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
              className="p-1.5 cursor-pointer rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#121921] border-2 border-slate-200 dark:border-slate-800 text-amber-500 hover:text-amber-400 transition-colors"
              title="Theme Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-amber-600" />}
            </button>

            {/* Settings button */}
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-1.5 cursor-pointer rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#121921] border-2 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all"
              title="Settings & Info"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* COMPREHENSIVE VIEWPORT MAIN PANEL */}
        <main className="flex-1 p-4 flex flex-col gap-4">
          
          {/* TAB 1: PREMIUM HOME DASHBOARD */}
          {activeTab === 'home' && (
            <div className="flex flex-col gap-4 animate-fade-in">
              
              {/* CURRENT ACCOUNT BALANCE BOARD WITH BOLD OUTLINES */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-[#11161D] dark:to-[#0D1217] p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-lg relative overflow-hidden">
                <div className="absolute right-0 bottom-0 w-20 h-20 bg-amber-500/10 rounded-full filter blur-xl pointer-events-none"></div>
                <div className="absolute left-0 top-0 w-16 h-16 bg-teal-500/10 rounded-full filter blur-xl pointer-events-none"></div>

                <div className="flex flex-col gap-1 inline-block">
                  <span className="text-[10px] uppercase tracking-widest text-[#64748B] dark:text-[#94A3B8] font-black leading-none">{t.currentBalanceLabel}</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white font-mono tracking-tight leading-none">{formatCurrencyValue(currentBalance)}</h2>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${currentBalance >= 0 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-red-500/10 text-red-600 dark:text-red-400'}`}>
                      {currentBalance >= 0 ? 'SAVING SURPLUS' : 'OVER BUDGET'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t-2 border-slate-200 dark:border-slate-800/70">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-slate-400 dark:text-slate-500 tracking-wider font-extrabold uppercase">{t.totalIncomeLabel}</span>
                    <p className="text-[11px] font-extrabold font-mono text-slate-800 dark:text-white mt-1">{formatCurrencyValue(totalIncome)}</p>
                  </div>
                  <div className="flex flex-col border-x-2 border-slate-200 dark:border-slate-800/70 px-2.5">
                    <span className="text-[8px] text-slate-400 dark:text-slate-500 tracking-wider font-extrabold uppercase">{t.totalSpendLabel}</span>
                    <p className="text-[11px] font-extrabold font-mono text-red-600 dark:text-red-400 mt-1">{formatCurrencyValue(totalExpense)}</p>
                  </div>
                  <div className="flex flex-col pl-2">
                    <span className="text-[8px] text-amber-500 dark:text-amber-400 tracking-wider font-extrabold uppercase">{t.weeklyLabel}</span>
                    <p className="text-[11px] font-extrabold font-mono text-amber-600 dark:text-amber-500 mt-1">{formatCurrencyValue(currentWeekExpense)}</p>
                  </div>
                </div>
              </div>

              {/* BUDGET TARGET LIMIT PANEL */}
              <div className="bg-slate-50 dark:bg-[#11161D] p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xs font-black text-amber-500 uppercase tracking-widest">{t.limitLabel}</h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                      {lang === 'bn' ? 'খরচ হয়েছে:' : 'Spent:'} {formatCurrencyValue(currentMonthExpense)}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-gray-400 font-mono bg-slate-200/50 dark:bg-slate-800 px-2 py-0.5 rounded-lg">
                    {lang === 'bn' ? 'অবশিষ্ট:' : 'Left:'} {formatCurrencyValue(budgetLeft)}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="w-full h-3 bg-slate-200 dark:bg-slate-900 rounded-full overflow-hidden p-[2px] border border-slate-300 dark:border-slate-800">
                    <div 
                      className={`h-full rounded-full transition-all duration-700 ${
                        percentSpent >= 90 ? 'bg-[#EF4444]' : 
                        percentSpent >= 75 ? 'bg-[#F59E0B]' : 
                        'bg-[#0D9488]'
                      }`}
                      style={{ width: `${percentSpent}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[9px] font-mono text-slate-500 font-bold">
                    <span>{percentSpent}%</span>
                    <span>{lang === 'bn' ? 'বাজেট সীমা:' : 'Target Limit:'} {formatCurrencyValue(budget)}</span>
                  </div>
                </div>

                {/* SLIDER CONTROLLER TO DYNAMICALLY EDIT BUDGET LIMIT */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-[8px] font-black uppercase tracking-wider text-slate-400 select-none">
                    {lang === 'bn' ? 'বাজেট টার্গেট পরিবর্তন:' : 'Change Target:'}
                  </span>
                  <input 
                    type="range"
                    min="5000"
                    max="150000"
                    step="5000"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-1/2 h-1 bg-slate-300 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* ADVICE CHIP ROW */}
              <div className={`p-4 rounded-2xl border-2 ${
                percentSpent >= 90 ? 'bg-red-500/5 border-red-500/25 text-red-900 dark:text-red-300' :
                percentSpent >= 75 ? 'bg-amber-500/5 border-amber-500/25 text-amber-950 dark:text-amber-300' :
                'bg-emerald-500/5 border-emerald-500/25 text-slate-800 dark:text-teal-300'
              } flex gap-2.5`}>
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-extrabold mb-0.5 text-slate-900 dark:text-white">{t.monthlyTipTitle}</p>
                  <p className="text-[10px] opacity-90 leading-relaxed font-semibold">
                    {percentSpent >= 90 ? t.budgetTipDanger : percentSpent >= 75 ? t.budgetTipWarning : t.budgetTipNormal}
                  </p>
                </div>
              </div>

              {/* STATS VISUAL CATEGORY METRICS GRAPH */}
              <div className="bg-slate-50 dark:bg-[#11161D] p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-white leading-none">{t.categoriesBreakdown}</h3>
                  <PieIcon className="w-4 h-4 text-slate-400" />
                </div>

                {categoryStats.length > 0 ? (
                  <div className="flex flex-col gap-3.5">
                    {/* Compact multi-segment horizontal progression representation */}
                    <div className="w-full h-3.5 bg-slate-200 dark:bg-slate-900 rounded-lg overflow-hidden flex border border-slate-300 dark:border-slate-800">
                      {categoryStats.map(item => (
                        <div 
                          key={item.cat.id}
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor: item.cat.color
                          }}
                          className="h-full border-r border-slate-300 dark:border-slate-950/40 last:border-0"
                          title={`${lang === 'bn' ? item.cat.titleBn : item.cat.titleEn}: ${item.percentage}%`}
                        />
                      ))}
                    </div>

                    {/* Numeric breakdown catalog */}
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      {categoryStats.map(item => (
                        <div key={item.cat.id} className="flex gap-2 items-start border-b border-dashed border-slate-200 dark:border-slate-800 pb-1.5 last:border-0">
                          <span className="w-3 h-3 text-xs rounded-lg mt-0.5 shrink-0 flex items-center justify-center bg-slate-200 dark:bg-slate-800" style={{ boxShadow: `inset 0 0 0 2px ${item.cat.color}` }}>
                            {item.cat.emoji}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate leading-tight">
                              {lang === 'bn' ? item.cat.titleBn : item.cat.titleEn}
                            </p>
                            <p className="text-[10px] font-black text-slate-600 dark:text-white font-mono mt-0.5">
                              {formatCurrencyValue(item.total)} <span className="opacity-65 text-slate-400 font-normal">({item.percentage}%)</span>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-xs text-slate-400 font-medium italic">
                    {lang === 'bn' ? "কোনো শ্রেণীভিত্তিক খরচের বিবরণ নেই!" : "No recorded expenses available for stats!"}
                  </div>
                )}
              </div>

              {/* QUICK RECENT LEDGER ENTRIES LIST VIEW */}
              <div className="bg-slate-50 dark:bg-[#11161D] p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 leading-none">{t.recentTransactions}</h3>
                  <button 
                    onClick={() => setActiveTab('ledger')}
                    className="text-[10px] font-black uppercase text-amber-500 hover:text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <span>{t.viewAll}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="space-y-2">
                  {transactions.slice(0, 4).map(tx => {
                    const d = getCategoryDetails(tx.category);
                    return (
                      <div 
                        key={tx.id} 
                        className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-white dark:bg-[#070A0F]/60 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 transition-all cursor-pointer"
                        onClick={() => triggerEdit(tx)}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-800/80 text-lg border border-slate-200 dark:border-slate-700 shadow-sm shrink-0">
                            {d.emoji}
                          </span>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate leading-none mb-1">{tx.title}</h4>
                            <span className="text-[8px] text-slate-400 dark:text-slate-500 font-mono font-bold uppercase tracking-wider leading-none block">{tx.date}</span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <p className={`text-xs font-black font-mono leading-none mb-1 ${tx.type === 'income' ? 'text-teal-600 dark:text-teal-400' : 'text-slate-700 dark:text-slate-300'}`}>
                            {tx.type === 'income' ? '+' : '-'} {formatCurrencyValue(tx.amount)}
                          </p>
                          <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-gray-400 border border-slate-200 dark:border-slate-700">
                            {lang === 'bn' ? d.titleBn : d.titleEn}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: COMPREHENSIVE TRANSACTIONS LEDGER */}
          {activeTab === 'ledger' && (
            <div className="flex flex-col gap-4 animate-fade-in">
              <div className="bg-slate-50 dark:bg-[#11161D] p-4.5 rounded-3xl border-2 border-slate-200 dark:border-slate-800 flex flex-col gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-800 dark:text-[#94A3B8] font-black uppercase tracking-wider">
                  <Filter className="w-4 h-4 text-amber-500" />
                  <span>Ledger Filtration Control</span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 pb-1">
                  <div className="flex flex-col gap-1">
                    <label className="text-[8px] text-slate-500 dark:text-slate-500 uppercase font-black">{t.categoryLabel}</label>
                    <select 
                      value={selectedCategoryFilter}
                      onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                      className="bg-white dark:bg-[#121921] border-2 border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-white rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-amber-500 font-bold"
                    >
                      <option value="all">{lang === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                          {cat.emoji} {lang === 'bn' ? cat.titleBn : cat.titleEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[8px] text-slate-500 dark:text-slate-500 uppercase font-black">{t.typeLabel}</label>
                    <select 
                      value={selectedTypeFilter}
                      onChange={(e) => setSelectedTypeFilter(e.target.value)}
                      className="bg-white dark:bg-[#121921] border-2 border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-white rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-amber-500 font-bold"
                    >
                      <option value="all">{lang === 'bn' ? 'আয় ও খরচ উভয়ই' : 'All Types'}</option>
                      <option value="income">{lang === 'bn' ? 'শুধুমাত্র আয়' : 'Incomes Only'}</option>
                      <option value="expense">{lang === 'bn' ? 'শুধুমাত্র খরচ' : 'Expenses Only'}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* MAIN SCROLLABLE LEDGER SYSTEM SCREEN */}
              <div className="space-y-3">
                {filteredLedger.length > 0 ? (
                  filteredLedger.map((tx) => {
                    const d = getCategoryDetails(tx.category);
                    return (
                      <div 
                        key={tx.id} 
                        className="bg-slate-50 dark:bg-[#11161D] p-4 rounded-3xl border-2 border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shadow-sm hover:border-amber-505 transition-all"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-10 h-10 rounded-2xl flex items-center justify-center bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800/80 text-xl shadow-sm shrink-0">
                            {d.emoji}
                          </span>

                          <div className="min-w-0">
                            <h4 className="text-xs font-extrabold text-[#0F172A] dark:text-white truncate mb-1 leading-none">{tx.title}</h4>
                            {tx.note && <p className="text-[10px] text-slate-500 dark:text-gray-400 truncate mb-1 leading-none font-medium">{tx.note}</p>}
                            <div className="flex items-center gap-1.5">
                              <span className="text-[8px] leading-none px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-black text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700">
                                {lang === 'bn' ? d.titleBn : d.titleEn}
                              </span>
                              <span className="text-[8px] font-mono text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">{tx.date}</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0 flex flex-col items-end gap-2">
                          <p className={`text-xs font-black font-mono leading-none ${tx.type === 'income' ? 'text-teal-600 dark:text-teal-300' : 'text-slate-800 dark:text-slate-100'}`}>
                            {tx.type === 'income' ? '+' : '-'} {formatCurrencyValue(tx.amount)}
                          </p>
                          
                          {/* Actions Panel */}
                          <div className="flex gap-1.5">
                            <button 
                              onClick={() => triggerEdit(tx)}
                              className="p-1 cursor-pointer text-amber-500 hover:bg-amber-500/10 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070A0F]"
                              title={t.edit}
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => deleteTransaction(tx.id)}
                              className="p-1 cursor-pointer text-rose-500 hover:bg-rose-500/10 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070A0F]"
                              title={t.delete}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-16 text-slate-400 text-xs italic font-medium">
                    {t.emptyTransactions}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: THE HIGH-END "ADD TRANSACTION" SPECIAL INTERACTIVE PANEL */}
          {activeTab === 'add' && (
            <div className="flex flex-col gap-4 animate-fade-in">
              <div className="flex justify-between items-center pb-1">
                <div className="flex items-center gap-1.5">
                  <FolderPlus className="w-5 h-5 text-amber-500" />
                  <h3 className="text-sm font-black text-slate-800 dark:text-white leading-none">
                    {editingTx ? t.editExpense : t.addExpense}
                  </h3>
                </div>
                {editingTx && (
                  <button 
                    onClick={cancelEditMode}
                    className="text-[9px] font-black uppercase text-rose-500 hover:underline"
                  >
                    {t.cancel}
                  </button>
                )}
              </div>

              {/* SPECIAL UI ADD FORM */}
              <form onSubmit={handleFormSubmit} className="bg-slate-50 dark:bg-[#11161D] p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800 flex flex-col gap-4">
                
                {/* Income/Expense Option Segment Controller */}
                <div className="flex gap-2 p-1.5 bg-slate-200/50 dark:bg-[#070A0E] rounded-2xl border-2 border-slate-200 dark:border-slate-800">
                  <button 
                    type="button"
                    onClick={() => setFormType('expense')}
                    className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${formType === 'expense' ? 'bg-[#EF4444] text-white shadow-lg' : 'text-slate-600 dark:text-slate-400'}`}
                  >
                    {t.expense}
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormType('income')}
                    className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${formType === 'income' ? 'bg-[#0D9488] text-white shadow-lg' : 'text-slate-600 dark:text-slate-400'}`}
                  >
                    {t.income}
                  </button>
                </div>

                {/* Amount Numeric Segment */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400">{t.amountPlaceholder}</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-black text-xl text-slate-400 dark:text-slate-300">৳</span>
                    <input 
                      type="number"
                      placeholder="0.00"
                      value={formAmount}
                      onChange={(e) => setFormAmount(e.target.value)}
                      className="w-full bg-white dark:bg-[#121921] border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl pl-10 pr-4 py-3 font-mono font-black text-xl focus:outline-none focus:border-amber-500"
                      required
                    />
                  </div>
                </div>

                {/* Description Text Input */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400">{lang === 'bn' ? 'বিবরণ' : 'Description'}</label>
                  <input 
                    type="text"
                    placeholder={t.titlePlaceholder}
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="w-full bg-white dark:bg-[#121921] border-2 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-2xl px-4 py-2.5 text-xs font-bold font-sans focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                {/* TRANSACTION TYPE SELECT & NEW CATEGORY DIRECT BUTTON */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black uppercase text-slate-400">{t.categoryLabel}</label>
                    <button 
                      type="button"
                      onClick={() => setIsCategoryCreatorOpen(true)}
                      className="text-[9px] font-black text-amber-500 hover:text-amber-400 uppercase flex items-center gap-1 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-full"
                    >
                      <Plus className="w-2.5 h-2.5 pointer-events-none" />
                      <span>{lang === 'bn' ? 'কাস্টম ক্যাটাগরি' : '+ Category'}</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-1.5">
                    {categories.map((c) => (
                      <button 
                        key={c.id}
                        type="button"
                        onClick={() => setFormCategory(c.id)}
                        className={`py-2 px-1.5 text-center flex flex-col justify-center items-center rounded-2xl border-2 transition-all ${
                          formCategory === c.id 
                            ? 'bg-amber-500/10 border-amber-500 text-amber-500 font-extrabold shadow-md transform scale-95' 
                            : 'bg-white dark:bg-[#121921] border-slate-100 dark:border-slate-800 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xl mb-1">{c.emoji}</span>
                        <span className="text-[8px] font-black tracking-wider truncate w-full">
                          {lang === 'bn' ? c.titleBn : c.titleEn}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* THE CUSTOM-UI CALENDAR CALENDAR SELECTOR DESIGN */}
                <div className="flex flex-col gap-1.5 relative">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400">{t.dateLabel}</label>
                    <span className="text-xs font-mono font-bold text-amber-500">{formDate}</span>
                  </div>

                  {/* Calendar Input Button */}
                  <button 
                    type="button"
                    onClick={() => setIsCalPopupOpen(!isCalPopupOpen)}
                    className="w-full bg-white dark:bg-[#121921] border-2 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-gray-300 rounded-2xl px-4 py-2.5 text-xs font-bold flex items-center justify-between hover:border-amber-500 transition-colors"
                  >
                    <span className="font-mono">{formDate}</span>
                    <CalIcon className="w-4 h-4 text-amber-500 shrink-0" />
                  </button>

                  {/* CUSTOM CALENDAR DROPDOWN PANEL */}
                  {isCalPopupOpen && (
                    <div className="absolute top-16 left-0 right-0 z-50 bg-white dark:bg-[#11161D] border-2 border-amber-500/80 rounded-3xl p-4 shadow-2xl animate-fade-in">
                      <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
                        <button 
                          type="button"
                          onClick={handlePrevMonth}
                          className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
                        >
                          <ChevronLeft className="w-4 h-4 text-slate-600 dark:text-gray-400" />
                        </button>
                        <h4 className="text-xs font-black tracking-wide text-slate-800 dark:text-white">
                          {lang === 'bn' ? monthNamesBn[calMonth] : monthNamesEn[calMonth]} {calYear}
                        </h4>
                        <button 
                          type="button"
                          onClick={handleNextMonth}
                          className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
                        >
                          <ChevronRight className="w-4 h-4 text-slate-600 dark:text-gray-400" />
                        </button>
                      </div>

                      {/* Weekday Names */}
                      <div className="grid grid-cols-7 gap-1 text-center mb-1 text-[8px] font-black text-slate-400 uppercase font-mono">
                        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                      </div>

                      {/* Day Grid */}
                      <div className="grid grid-cols-7 gap-1">
                        {daysGrid.map((day, idx) => {
                          const isSelectedDay = day !== null && 
                            formDate === `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                          
                          if (day === null) {
                            return <div key={`empty-${idx}`} />;
                          }

                          return (
                            <button 
                              key={`day-${day}`}
                              type="button"
                              onClick={() => selectDay(day)}
                              className={`h-7 w-full text-center text-[10px] font-bold font-mono rounded-lg transition-all ${
                                isSelectedDay 
                                  ? 'bg-amber-500 text-black font-black scale-90' 
                                  : 'hover:bg-amber-500/15 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Additional Note Optional text input */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400">{t.noteLabel}</label>
                  <textarea 
                    rows={2}
                    placeholder={t.notePlaceholder}
                    value={formNote}
                    onChange={(e) => setFormNote(e.target.value)}
                    className="w-full bg-white dark:bg-[#121921] border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl px-4 py-2.5 text-xs font-bold font-sans focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>

                {/* Action Submit parameters */}
                <button 
                  type="submit"
                  className="w-full mt-2 py-3.5 bg-gradient-to-tr from-amber-500 to-amber-600 hover:bg-gradient-to-tr hover:from-amber-400 hover:to-amber-500 text-black font-black text-xs rounded-2xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-1.5 uppercase tracking-wide cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>{editingTx ? t.save : t.addExpense}</span>
                </button>

              </form>
            </div>
          )}

          {/* TAB 4: ADVANCED TILL/CALCULATOR VIEW AND CALCULATOR HISTORY RENDER */}
          {activeTab === 'calculator' && (
            <div className="flex flex-col gap-4 animate-fade-in font-mono">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 leading-none">{t.miniCalc}</h3>
                <CalcIcon className="w-4.5 h-4.5 text-amber-500" />
              </div>

              <div className="bg-slate-50 dark:bg-[#11161D] p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800 flex flex-col gap-4">
                {/* Result screen monitor */}
                <div className="bg-white dark:bg-[#070A0F] p-4.5 rounded-2xl text-right border-2 border-slate-200 dark:border-slate-900 min-h-[95px] flex flex-col justify-between">
                  <span className="text-[11px] text-slate-400 dark:text-slate-500 font-mono tracking-wider block break-all min-h-[16px]">
                    {calcFormula || ' '}
                  </span>
                  <span className="text-3xl font-mono font-black text-slate-900 dark:text-white block truncate select-all">
                    {calcDisplay}
                  </span>
                </div>

                {/* Calculator Key layouts */}
                <div className="grid grid-cols-4 gap-2">
                  <button 
                    onClick={() => handleCalcClick('C')}
                    className="h-11 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 font-bold font-mono text-xs shadow transition-colors cursor-pointer"
                  >
                    C
                  </button>
                  <button 
                    onClick={() => handleCalcClick('(')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-700 dark:text-slate-300 font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    (
                  </button>
                  <button 
                    onClick={() => handleCalcClick(')')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-700 dark:text-slate-300 font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    )
                  </button>
                  <button 
                    onClick={() => handleCalcClick('÷')}
                    className="h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-500 font-bold font-mono text-xs transition-colors cursor-pointer"
                  >
                    ÷
                  </button>

                  <button 
                    onClick={() => handleCalcClick('7')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors"
                  >
                    7
                  </button>
                  <button 
                    onClick={() => handleCalcClick('8')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    8
                  </button>
                  <button 
                    onClick={() => handleCalcClick('9')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    9
                  </button>
                  <button 
                    onClick={() => handleCalcClick('×')}
                    className="h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-500 font-bold font-mono text-xs transition-colors cursor-pointer"
                  >
                    ×
                  </button>

                  <button 
                    onClick={() => handleCalcClick('4')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    4
                  </button>
                  <button 
                    onClick={() => handleCalcClick('5')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    5
                  </button>
                  <button 
                    onClick={() => handleCalcClick('6')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    6
                  </button>
                  <button 
                    onClick={() => handleCalcClick('-')}
                    className="h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-500 font-bold font-mono text-xs transition-colors cursor-pointer"
                  >
                    -
                  </button>

                  <button 
                    onClick={() => handleCalcClick('1')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    1
                  </button>
                  <button 
                    onClick={() => handleCalcClick('2')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    2
                  </button>
                  <button 
                    onClick={() => handleCalcClick('3')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    3
                  </button>
                  <button 
                    onClick={() => handleCalcClick('+')}
                    className="h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-500 font-bold font-mono text-xs transition-colors cursor-pointer"
                  >
                    +
                  </button>

                  <button 
                    onClick={() => handleCalcClick('0')}
                    className="col-span-2 h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-mono text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    0
                  </button>
                  <button 
                    onClick={() => handleCalcClick('.')}
                    className="h-11 rounded-xl bg-white dark:bg-[#1C232B] hover:bg-slate-100 dark:hover:bg-[#252E38] text-slate-800 dark:text-white font-bold font-[#1C232B] text-xs border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    .
                  </button>
                  <button 
                    onClick={() => handleCalcClick('=')}
                    className="h-11 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-black font-mono text-sm shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    =
                  </button>
                </div>
              </div>

              {/* DYNAMIC CALCULATOR LOG HISTORY SECTION */}
              <div className="bg-slate-50 dark:bg-[#11161D] p-5 rounded-3xl border-2 border-slate-200 dark:border-slate-800 flex flex-col gap-3">
                <div className="flex justify-between items-center pb-1">
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 font-extrabold uppercase">
                    <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{t.calcHistoryLabel}</span>
                  </div>
                  {calcHistory.length > 0 && (
                    <button 
                      onClick={() => {
                        setCalcHistory([]);
                        showToast(lang === 'bn' ? "ইতিহাস মুছে ফেলা হয়েছে!" : "History cleared!");
                      }}
                      className="text-[9px] font-black uppercase text-red-500 hover:underline cursor-pointer"
                    >
                      {t.clearHistory}
                    </button>
                  )}
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {calcHistory.length > 0 ? (
                    calcHistory.map((item) => (
                      <div 
                        key={item.id} 
                        className="bg-white dark:bg-[#070A0F]/65 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate leading-none mb-1 font-mono">{item.formula}</p>
                          <p className="font-mono font-black text-slate-800 dark:text-white text-sm">
                            = {Number(item.result).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US')}
                          </p>
                        </div>
                        <span className="text-[8px] font-bold text-slate-400 dark:text-slate-500 shrink-0 font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                          {item.timestamp}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-slate-400 italic text-[11px] font-medium font-sans">
                      {t.emptyHistory}
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

        </main>

        {/* PERMANENT LOWER FLOATING ACTION BAR FOR SAFE AND PREMIUM TRANSITIONING */}
        <nav className="fixed sm:absolute bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0C1218]/95 backdrop-blur-md border-t-2 border-slate-100 dark:border-slate-800/80 p-4 flex items-center justify-around shadow-2xl rounded-none sm:rounded-b-3xl">
          
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'home' ? 'text-amber-500' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'}`}
          >
            <HomeIcon className="w-5 h-5 shrink-0" />
            <span className="text-[9px] font-black tracking-wider uppercase">{lang === 'bn' ? "হোম" : "Home"}</span>
          </button>

          <button 
            onClick={() => setActiveTab('ledger')}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'ledger' ? 'text-amber-500' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'}`}
          >
            <CircleDollarSign className="w-5 h-5 shrink-0" />
            <span className="text-[9px] font-black tracking-wider uppercase">{lang === 'bn' ? "ইতিহাস" : "Expense"}</span>
          </button>

          {/* ADD BUTTON IS KEPT INTEGRATED SEAMLESSLY AS PERMANENT CONTROLLER ON BOTTOM BAR */}
          <button 
            onClick={() => {
              setEditingTx(null);
              setFormTitle('');
              setFormAmount('');
              setFormNote('');
              setFormDate(new Date().toISOString().split('T')[0]);
              setActiveTab('add');
            }}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'add' ? 'text-amber-500' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'}`}
          >
            <Plus className="w-5 h-5 shrink-0" />
            <span className="text-[9px] font-black tracking-wider uppercase">{lang === 'bn' ? "যোগ করুন" : "Add Record"}</span>
          </button>

          <button 
            onClick={() => setActiveTab('calculator')}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'calculator' ? 'text-amber-500' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'}`}
          >
            <CalcIcon className="w-5 h-5 shrink-0" />
            <span className="text-[9px] font-black tracking-wider uppercase">{lang === 'bn' ? "ক্যালকুলেটর" : "Calculator"}</span>
          </button>

        </nav>

        {/* MODAL 1: DEDICATED SETTINGS AND CREATOR BIO MODAL */}
        {isSettingsOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white dark:bg-[#0D1219] border-2 border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl relative animate-fade-in flex flex-col gap-4">
              
              <button 
                onClick={() => setIsSettingsOpen(false)}
                className="absolute top-4.5 right-4.5 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 pr-8">
                <Settings className="w-5 h-5 text-amber-500 shrink-0" />
                <h3 className="text-sm font-black text-slate-800 dark:text-white leading-none">{t.settings}</h3>
              </div>

              {/* Creator Informational Profile Panel */}
              <div className="p-4 bg-slate-100 dark:bg-[#121921] rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping shrink-0" />
                  <h4 className="text-xs font-black uppercase text-amber-500 tracking-wider font-mono">{t.devProfile}</h4>
                </div>
                <div className="space-y-1 text-xs">
                  <p className="text-slate-800 dark:text-white font-extrabold">{t.devName}</p>
                  <p className="text-slate-500 dark:text-gray-400 text-[11px] font-mono select-all break-all">{t.devEmail}</p>
                </div>
                {/* Send/Copy Email direct action */}
                <div className="flex gap-2 pt-1 border-t border-slate-200 dark:border-slate-800 mt-1">
                  <button 
                    onClick={copyCreatorEmail}
                    className="flex-1 py-1.5 px-3 bg-white dark:bg-[#1A232D] hover:bg-slate-50 dark:hover:bg-[#252E38] text-[10px] font-bold text-slate-800 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copyFeedback ? (lang === 'bn' ? "কপি হয়েছে" : "Copied") : (lang === 'bn' ? "কপি করুন" : "Copy Email")}</span>
                  </button>
                  <a 
                    href={`mailto:tamimjobs01@gmail.com?subject=TakaTracker%20Pro%20Feedback`}
                    className="flex-1 py-1.5 px-3 bg-[#0D9488] hover:bg-teal-500 text-[10px] font-extrabold text-white rounded-lg flex items-center justify-center gap-1 transition-colors text-center"
                  >
                    <Info className="w-3 h-3" />
                    <span>{lang === 'bn' ? "যোগাযোগ" : "Email Creator"}</span>
                  </a>
                </div>
              </div>

              {/* Data Export / Import Tools Panel */}
              <div className="flex flex-col gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.dataMgmt}</h4>
                
                <button 
                  onClick={handleExportData}
                  className="w-full text-left py-2 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-[#121921] dark:hover:bg-[#1A232D] rounded-xl text-xs font-black text-slate-700 dark:text-gray-300 transition-all flex items-center gap-2 cursor-pointer border border-slate-200 dark:border-slate-800"
                >
                  <Download className="w-4 h-4 text-amber-500" />
                  <span>{t.exportJson}</span>
                </button>

                <div className="relative">
                  <input 
                    type="file"
                    accept=".json"
                    onChange={handleImportData}
                    className="absolute inset-0 opacity-0 pointer-events-auto cursor-pointer"
                  />
                  <button 
                    type="button"
                    className="w-full text-left py-2 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-[#121921] dark:hover:bg-[#1A232D] rounded-xl text-xs font-black text-slate-700 dark:text-gray-300 transition-all flex items-center gap-2 border border-slate-200 dark:border-slate-800"
                  >
                    <Upload className="w-4 h-4 text-teal-400" />
                    <span>{t.importJson}</span>
                  </button>
                </div>

                {/* Reset app options */}
                <button 
                  onClick={() => {
                    if (confirm(lang === 'bn' ? "আপনি কি নিশ্চিতভাবে সব তথ্য ডিলিট করতে চান?" : "Are you sure you want to completely erase all data records?")) {
                      localStorage.clear();
                      window.location.reload();
                    }
                  }}
                  className="w-full text-left py-2 px-3 bg-rose-500/10 hover:bg-rose-500/20 rounded-xl text-xs font-black text-rose-500 transition-colors flex items-center gap-2 cursor-pointer border border-rose-500/20"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{lang === 'bn' ? "সব ডাটা রিসেট করুন" : "Factory Reset App"}</span>
                </button>
              </div>

            </div>
          </div>
        )}

        {/* MODAL 2: CUSTOM DYNAMIC CATEGORY CREATOR POPUP */}
        {isCategoryCreatorOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white dark:bg-[#10151E] border-2 border-amber-500 rounded-3xl p-5 shadow-2xl relative animate-fade-in flex flex-col gap-4">
              
              <button 
                onClick={() => setIsCategoryCreatorOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-lg bg-slate-100 dark:bg-slate-805 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <h3 className="text-xs font-black uppercase tracking-widest text-[#0F172A] dark:text-white pb-1.5 border-b border-slate-200 dark:border-slate-800">
                {t.customCategoryTitle}
              </h3>

              <form onSubmit={handleCreateCategory} className="flex flex-col gap-3.5">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">{t.categoryNameLabel}</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. Subscriptions"
                    value={customCatName}
                    onChange={(e) => setCustomCatName(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-[#1A232D] border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">{t.categoryIconLabel}</label>
                  <div className="grid grid-cols-6 gap-2 bg-slate-100 dark:bg-[#1A232D] p-2.5 rounded-xl">
                    {['🎁', '🎮', '🚗', '🍕', '🍟', '💡', '💼', '🎓', '🐶', '📚', '🏠', '✈️'].map((emoji) => (
                      <button 
                        key={emoji}
                        type="button"
                        onClick={() => setCustomCatEmoji(emoji)}
                        className={`text-xl p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-center ${customCatEmoji === emoji ? 'bg-amber-500/20 border border-amber-500/80 scale-110' : ''}`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">{t.categoryColorLabel}</label>
                  <div className="flex gap-2.5 items-center justify-start bg-slate-100 dark:bg-[#1A232D] p-3 rounded-xl">
                    {[
                      { code: '#EF4444', label: 'red' },
                      { code: '#3B82F6', label: 'blue' },
                      { code: '#10B981', label: 'green' },
                      { code: '#F59E0B', label: 'orange' },
                      { code: '#8B5CF6', label: 'purple' },
                      { code: '#0D9488', label: 'teal' }
                    ].map((col) => (
                      <button 
                        key={col.code}
                        type="button"
                        onClick={() => setCustomCatColor(col.code)}
                        className={`w-6 h-6 rounded-full cursor-pointer transition-transform relative ${customCatColor === col.code ? 'scale-110 ring-2 ring-amber-500' : ''}`}
                        style={{ backgroundColor: col.code }}
                        title={col.label}
                      >
                        {customCatColor === col.code && (
                          <Check className="w-3 h-3 text-white absolute inset-0 m-auto font-black" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-2.5 bg-[#0D9488] hover:bg-teal-500 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md mt-1 cursor-pointer"
                >
                  {t.submitCategory}
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
