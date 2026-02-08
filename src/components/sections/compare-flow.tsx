"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  ChevronLeft, 
  MapPin, 
  Plane, 
  Building2, 
  Stethoscope,
  Shield,
  Star,
  Clock,
  DollarSign,
  Check,
  Globe,
  Home,
  Search,
  ExternalLink,
  Phone,
  Mail,
  Award,
  Users,
  Calendar,
  BadgeCheck,
  Info,
  Heart,
  Activity,
  Droplets,
  Zap,
  Crown,
  TrendingUp,
  Scale,
  CheckCircle
} from "lucide-react";

import {
  RESIDENCE_COUNTRIES,
  DESTINATION_COUNTRIES,
  CONDITIONS,
  CREDIBILITY_METRICS,
  MOCK_HOSPITALS,
  MOCK_FLIGHTS,
  MOCK_ACCOMMODATIONS,
  getHospitalsForSearch,
  getConditionCategories,
  getConditionsByCategory,
  formatPrice,
  type Country,
  type Condition,
  type Hospital,
  type Flight,
  type Accommodation,
} from "@/lib/medical-data";

import { cn } from "@/lib/utils";
import { GoogleMap } from "@/components/sections/google-map";

// Steps in the compare flow
type Step = "residence" | "condition" | "scope" | "preferences" | "results";

// User preferences for smart matching
interface UserPreferences {
  budget: "economy" | "moderate" | "premium" | null;
  priority: "best-value" | "premium-quality" | "fastest-recovery" | null;
  healthConditions: string[];
  travelFlexibility: "flexible" | "limited" | null;
}

// Smart match result type
interface SmartMatchResult {
  hospital: Hospital;
  matchScore: number;
  badges: string[];
  costBenefit: {
    score: number;
    label: string;
  };
  alternativeTreatments?: string[];
}

interface UserSelection {
  residenceCountry: Country | null;
  condition: Condition | null;
  scope: "domestic" | "international" | null;
}

// Health condition risk factors
const HEALTH_CONDITIONS = [
  { id: "diabetes", label: "Diabetes", icon: Activity, riskLevel: "moderate" },
  { id: "heart-disease", label: "Heart Disease", icon: Heart, riskLevel: "high" },
  { id: "immunocompromised", label: "Immunocompromised", icon: Shield, riskLevel: "high" },
  { id: "obesity", label: "Obesity (BMI > 30)", icon: Scale, riskLevel: "moderate" },
  { id: "elderly", label: "Age 65+", icon: Users, riskLevel: "moderate" },
  { id: "smoker", label: "Current Smoker", icon: Activity, riskLevel: "moderate" },
  { id: "blood-disorder", label: "Blood Clotting Disorder", icon: Droplets, riskLevel: "high" },
  { id: "none", label: "None of the above", icon: CheckCircle, riskLevel: "low" },
];

// Smart matching algorithm
function calculateSmartMatch(
  hospital: Hospital,
  condition: Condition,
  preferences: UserPreferences,
  usBaselineCost: number
): SmartMatchResult {
  const treatment = hospital.treatments.find(t => t.conditionId === condition.id);
  const treatmentCost = treatment?.avgPrice || 0;
  const badges: string[] = [];
  let matchScore = 50; // Base score

  // 1. Budget alignment (0-25 points)
  const costRatio = treatmentCost / usBaselineCost;
  if (preferences.budget === "economy" && costRatio < 0.3) {
    matchScore += 25;
    badges.push("Budget Friendly");
  } else if (preferences.budget === "moderate" && costRatio >= 0.3 && costRatio < 0.6) {
    matchScore += 25;
    badges.push("Best Balance");
  } else if (preferences.budget === "premium" && costRatio >= 0.5) {
    matchScore += 25;
    badges.push("Premium Choice");
  } else {
    matchScore += 10; // Partial match
  }

  // 2. Priority alignment (0-25 points)
  if (preferences.priority === "best-value") {
    const valueScore = (hospital.credibilityScore / 100) / costRatio;
    if (valueScore > 2) {
      matchScore += 25;
      badges.push("Best Value");
    } else if (valueScore > 1) {
      matchScore += 15;
    }
  } else if (preferences.priority === "premium-quality") {
    if (hospital.credibilityScore >= 90 && hospital.jciAccredited) {
      matchScore += 25;
      badges.push("Premium Quality");
    } else if (hospital.credibilityScore >= 80) {
      matchScore += 15;
    }
  } else if (preferences.priority === "fastest-recovery") {
    if (treatment?.includesStay && (treatment.stayDays ?? 0) >= 3) {
      matchScore += 25;
      badges.push("Fast Recovery");
    } else if (hospital.specializations.includes(condition.category)) {
      matchScore += 20;
      badges.push("Specialized Care");
    }
  }

  // 3. Health risk assessment (0-15 points)
  const hasHighRisk = preferences.healthConditions.some(
    c => HEALTH_CONDITIONS.find(h => h.id === c)?.riskLevel === "high"
  );
  const hasModerateRisk = preferences.healthConditions.some(
    c => HEALTH_CONDITIONS.find(h => h.id === c)?.riskLevel === "moderate"
  );

  if (hasHighRisk) {
    // High-risk patients need top hospitals
    if (hospital.credibilityScore >= 90 && hospital.jciAccredited) {
      matchScore += 15;
      badges.push("Risk-Appropriate");
    } else if (hospital.credibilityScore >= 85) {
      matchScore += 8;
    } else {
      matchScore -= 10; // Penalize lower-quality for high-risk
    }
  } else if (hasModerateRisk) {
    if (hospital.credibilityScore >= 80) {
      matchScore += 15;
    }
  } else {
    matchScore += 15; // No risk factors
  }

  // 4. Travel flexibility (0-10 points)
  const country = DESTINATION_COUNTRIES.find(c => c.code === hospital.country);
  if (preferences.travelFlexibility === "limited") {
    if (country?.visaEase === "easy") {
      matchScore += 10;
      badges.push("Easy Travel");
    } else if (country?.visaEase === "moderate") {
      matchScore += 5;
    }
  } else {
    matchScore += 10;
  }

  // 5. Credibility bonus (0-10 points)
  matchScore += Math.round(hospital.credibilityScore / 10);

  // Calculate cost-benefit score
  const costBenefitScore = Math.round((hospital.credibilityScore / costRatio) * 10) / 10;
  let costBenefitLabel = "Fair";
  if (costBenefitScore > 300) costBenefitLabel = "Excellent";
  else if (costBenefitScore > 200) costBenefitLabel = "Very Good";
  else if (costBenefitScore > 150) costBenefitLabel = "Good";

  // Cap score at 100
  matchScore = Math.min(100, Math.max(0, matchScore));

  // Add top match badge
  if (matchScore >= 90) {
    badges.unshift("Top Match");
  } else if (matchScore >= 80) {
    badges.unshift("Great Match");
  }

  return {
    hospital,
    matchScore,
    badges,
    costBenefit: {
      score: costBenefitScore,
      label: costBenefitLabel,
    },
  };
}

export function CompareFlow() {
  const [currentStep, setCurrentStep] = React.useState<Step>("residence");
  const [selection, setSelection] = React.useState<UserSelection>({
    residenceCountry: null,
    condition: null,
    scope: null,
  });
  const [preferences, setPreferences] = React.useState<UserPreferences>({
    budget: null,
    priority: null,
    healthConditions: [],
    travelFlexibility: null,
  });
  const [selectedHospital, setSelectedHospital] = React.useState<Hospital | null>(null);
  const [activeTab, setActiveTab] = React.useState<"hospitals" | "flights" | "stays">("hospitals");

  const steps: { id: Step; label: string; icon: React.ReactNode }[] = [
    { id: "residence", label: "Your Location", icon: <Home className="w-5 h-5" /> },
    { id: "condition", label: "Medical Need", icon: <Stethoscope className="w-5 h-5" /> },
    { id: "scope", label: "Search Scope", icon: <Globe className="w-5 h-5" /> },
    { id: "preferences", label: "Preferences", icon: <Star className="w-5 h-5" /> },
    { id: "results", label: "Compare", icon: <Search className="w-5 h-5" /> },
  ];

  const stepIndex = steps.findIndex(s => s.id === currentStep);

  const canProceed = () => {
    switch (currentStep) {
      case "residence":
        return selection.residenceCountry !== null;
      case "condition":
        return selection.condition !== null;
      case "scope":
        return selection.scope !== null;
      case "preferences":
        return preferences.budget !== null && preferences.priority !== null;
      default:
        return false;
    }
  };

  const handleNext = () => {
    const nextIndex = stepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id);
    }
  };

  const handleBack = () => {
    const prevIndex = stepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id);
    }
  };

  const hospitals = React.useMemo(() => {
    if (!selection.condition || !selection.residenceCountry || !selection.scope) {
      return [];
    }
    return getHospitalsForSearch(
      selection.condition.id,
      selection.residenceCountry.code,
      selection.scope
    );
  }, [selection]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center">
                <motion.div
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all",
                    index < stepIndex
                      ? "bg-[#7CB69D] border-[#7CB69D] text-white"
                      : index === stepIndex
                      ? "bg-[#4A6B8A] border-[#4A6B8A] text-white"
                      : "bg-white border-[#DCC8B8] text-[#999]"
                  )}
                  whileHover={{ scale: 1.05 }}
                >
                  {index < stepIndex ? <Check className="w-5 h-5" /> : step.icon}
                </motion.div>
                <span className={cn(
                  "text-xs mt-2 font-medium hidden sm:block",
                  index <= stepIndex ? "text-[#1A1A1A]" : "text-[#999]"
                )}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={cn(
                  "flex-1 h-0.5 mx-2",
                  index < stepIndex ? "bg-[#7CB69D]" : "bg-[#DCC8B8]"
                )} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {currentStep === "residence" && (
          <StepResidence
            key="residence"
            selection={selection}
            setSelection={setSelection}
          />
        )}
        {currentStep === "condition" && (
          <StepCondition
            key="condition"
            selection={selection}
            setSelection={setSelection}
          />
        )}
        {currentStep === "scope" && (
          <StepScope
            key="scope"
            selection={selection}
            setSelection={setSelection}
          />
        )}
        {currentStep === "preferences" && (
          <StepPreferences
            key="preferences"
            preferences={preferences}
            setPreferences={setPreferences}
          />
        )}
        {currentStep === "results" && (
          <StepResults
            key="results"
            selection={selection}
            setSelection={setSelection}
            preferences={preferences}
            hospitals={hospitals}
            selectedHospital={selectedHospital}
            setSelectedHospital={setSelectedHospital}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        )}
      </AnimatePresence>

      {/* Navigation */}
      {currentStep !== "results" && (
        <div className="flex justify-between mt-8 max-w-2xl mx-auto">
          <button
            onClick={handleBack}
            disabled={stepIndex === 0}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all",
              stepIndex === 0
                ? "opacity-0 pointer-events-none"
                : "bg-white border border-[#DCC8B8] text-[#1A1A1A] hover:bg-[#F5F0EB]"
            )}
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all",
              canProceed()
                ? "bg-[#4A6B8A] text-white hover:bg-[#3D5A73]"
                : "bg-[#DCC8B8] text-white cursor-not-allowed"
            )}
          >
            Continue
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Credibility Info */}
      {currentStep === "residence" && (
        <CredibilityExplainer />
      )}
    </div>
  );
}

// Step 1: Select Residence Country
function StepResidence({
  selection,
  setSelection,
}: {
  selection: UserSelection;
  setSelection: React.Dispatch<React.SetStateAction<UserSelection>>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-2xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-3">
          Where are you located?
        </h2>
        <p className="text-[#666] text-lg">
          Select your country of residence to find the best healthcare options
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {RESIDENCE_COUNTRIES.map((country) => (
          <motion.button
            key={country.code}
            onClick={() => setSelection(prev => ({ ...prev, residenceCountry: country }))}
            className={cn(
              "flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left",
              selection.residenceCountry?.code === country.code
                ? "border-[#4A6B8A] bg-[#4A6B8A]/5"
                : "border-[#E5E5E5] bg-white hover:border-[#DCC8B8]"
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="font-medium text-[#1A1A1A]">{country.name}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

// Step 2: Select Medical Condition
function StepCondition({
  selection,
  setSelection,
}: {
  selection: UserSelection;
  setSelection: React.Dispatch<React.SetStateAction<UserSelection>>;
}) {
  const [activeCategory, setActiveCategory] = React.useState<string>("orthopedic");
  const categories = getConditionCategories();
  const categoryLabels: Record<string, string> = {
    orthopedic: "Orthopedic",
    dental: "Dental",
    cardiac: "Cardiac",
    oncology: "Oncology",
    cosmetic: "Cosmetic",
    general: "General",
    emergency: "Emergency",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-3">
          What treatment do you need?
        </h2>
        <p className="text-[#666] text-lg">
          Select your medical condition or procedure
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all",
              activeCategory === cat
                ? "bg-[#4A6B8A] text-white"
                : "bg-white border border-[#E5E5E5] text-[#666] hover:border-[#4A6B8A]"
            )}
          >
            {categoryLabels[cat] || cat}
          </button>
        ))}
      </div>

      {/* Conditions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto">
        {getConditionsByCategory(activeCategory).map((condition) => (
          <motion.button
            key={condition.id}
            onClick={() => setSelection(prev => ({ ...prev, condition }))}
            className={cn(
              "flex items-start gap-3 p-4 rounded-xl border-2 transition-all text-left",
              selection.condition?.id === condition.id
                ? "border-[#4A6B8A] bg-[#4A6B8A]/5"
                : "border-[#E5E5E5] bg-white hover:border-[#DCC8B8]"
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-2xl">{condition.icon}</span>
            <div>
              <p className="font-medium text-[#1A1A1A]">{condition.name}</p>
              <p className="text-xs text-[#999] mt-1">
                Recovery: {condition.recoveryDays.min}-{condition.recoveryDays.max} days
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

// Step 3: Select Search Scope
function StepScope({
  selection,
  setSelection,
}: {
  selection: UserSelection;
  setSelection: React.Dispatch<React.SetStateAction<UserSelection>>;
}) {
  const domesticCountry = DESTINATION_COUNTRIES.find(
    c => c.code === selection.residenceCountry?.code
  );
  const hasDomesticOptions = domesticCountry !== undefined;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-3">
          Where would you like treatment?
        </h2>
        <p className="text-[#666] text-lg">
          Choose between local healthcare or international medical tourism
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Domestic Option */}
        <motion.button
          onClick={() => hasDomesticOptions && setSelection(prev => ({ ...prev, scope: "domestic" }))}
          className={cn(
            "relative p-6 rounded-2xl border-2 transition-all text-left",
            !hasDomesticOptions
              ? "opacity-50 cursor-not-allowed border-[#E5E5E5] bg-gray-50"
              : selection.scope === "domestic"
              ? "border-[#4A6B8A] bg-[#4A6B8A]/5"
              : "border-[#E5E5E5] bg-white hover:border-[#DCC8B8]"
          )}
          whileHover={hasDomesticOptions ? { scale: 1.02 } : {}}
          whileTap={hasDomesticOptions ? { scale: 0.98 } : {}}
          disabled={!hasDomesticOptions}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-[#7CB69D]/20 flex items-center justify-center">
              <Home className="w-7 h-7 text-[#7CB69D]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A1A1A]">Within Your Country</h3>
              <p className="text-sm text-[#666]">
                {selection.residenceCountry?.name}
              </p>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-[#666]">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#7CB69D]" />
              No travel visa required
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#7CB69D]" />
              Familiar healthcare system
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#7CB69D]" />
              Easier insurance claims
            </li>
          </ul>
          {!hasDomesticOptions && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-2xl">
              <p className="text-sm text-[#999]">Not available for your country</p>
            </div>
          )}
        </motion.button>

        {/* International Option */}
        <motion.button
          onClick={() => setSelection(prev => ({ ...prev, scope: "international" }))}
          className={cn(
            "p-6 rounded-2xl border-2 transition-all text-left",
            selection.scope === "international"
              ? "border-[#4A6B8A] bg-[#4A6B8A]/5"
              : "border-[#E5E5E5] bg-white hover:border-[#DCC8B8]"
          )}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-[#4A6B8A]/20 flex items-center justify-center">
              <Globe className="w-7 h-7 text-[#4A6B8A]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A1A1A]">International</h3>
              <p className="text-sm text-[#666]">Medical Tourism</p>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-[#666]">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#7CB69D]" />
              Up to 80% cost savings
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#7CB69D]" />
              World-class facilities
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#7CB69D]" />
              JCI accredited hospitals
            </li>
          </ul>


        </motion.button>
      </div>
    </motion.div>
  );
}

// Step 4: Preferences for Smart Matching
function StepPreferences({
  preferences,
  setPreferences,
}: {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
}) {
  const budgetOptions = [
    { id: "economy", label: "Economy", description: "Lowest cost options", icon: DollarSign },
    { id: "moderate", label: "Moderate", description: "Balance of cost & quality", icon: Scale },
    { id: "premium", label: "Premium", description: "Top-tier facilities only", icon: Crown },
  ];

  const priorityOptions = [
    { id: "best-value", label: "Best Value", description: "Maximum quality per dollar", icon: TrendingUp },
    { id: "premium-quality", label: "Premium Quality", description: "Highest rated hospitals", icon: Star },
    { id: "fastest-recovery", label: "Fastest Recovery", description: "Specialized care, quick return", icon: Zap },
  ];

  const travelOptions = [
    { id: "flexible", label: "Flexible", description: "Open to any destination" },
    { id: "limited", label: "Limited", description: "Prefer easy visa countries" },
  ];

  const toggleHealthCondition = (id: string) => {
    if (id === "none") {
      setPreferences(prev => ({ ...prev, healthConditions: ["none"] }));
    } else {
      setPreferences(prev => ({
        ...prev,
        healthConditions: prev.healthConditions.includes(id)
          ? prev.healthConditions.filter(c => c !== id)
          : [...prev.healthConditions.filter(c => c !== "none"), id]
      }));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-3">
          Personalize Your Search
        </h2>
        <p className="text-[#666] text-lg">
          Help us find the best matches for your needs
        </p>
      </div>

      {/* Budget Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-[#4A6B8A]" />
          What's your budget preference?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {budgetOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <motion.button
                key={option.id}
                onClick={() => setPreferences(prev => ({ ...prev, budget: option.id as UserPreferences["budget"] }))}
                className={cn(
                  "p-4 rounded-xl border-2 transition-all text-left",
                  preferences.budget === option.id
                    ? "border-[#4A6B8A] bg-[#4A6B8A]/5"
                    : "border-[#E5E5E5] bg-white hover:border-[#DCC8B8]"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <IconComponent className="w-6 h-6 mb-2 text-[#4A6B8A]" />
                <p className="font-medium text-[#1A1A1A]">{option.label}</p>
                <p className="text-xs text-[#666]">{option.description}</p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Priority Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-[#4A6B8A]" />
          What's most important to you?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {priorityOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <motion.button
                key={option.id}
                onClick={() => setPreferences(prev => ({ ...prev, priority: option.id as UserPreferences["priority"] }))}
                className={cn(
                  "p-4 rounded-xl border-2 transition-all text-left",
                  preferences.priority === option.id
                    ? "border-[#4A6B8A] bg-[#4A6B8A]/5"
                    : "border-[#E5E5E5] bg-white hover:border-[#DCC8B8]"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <IconComponent className="w-6 h-6 mb-2 text-[#4A6B8A]" />
                <p className="font-medium text-[#1A1A1A]">{option.label}</p>
                <p className="text-xs text-[#666]">{option.description}</p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Health Conditions */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2 flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#4A6B8A]" />
          Any health conditions we should know about?
        </h3>
        <p className="text-sm text-[#666] mb-4">
          This helps us recommend hospitals best equipped for your needs
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {HEALTH_CONDITIONS.map((condition) => {
            const IconComponent = condition.icon;
            return (
              <button
                key={condition.id}
                onClick={() => toggleHealthCondition(condition.id)}
                className={cn(
                  "flex items-center gap-2 p-3 rounded-lg border transition-all text-left text-sm",
                  preferences.healthConditions.includes(condition.id)
                    ? condition.id === "none"
                      ? "border-[#7CB69D] bg-[#7CB69D]/10 text-[#7CB69D]"
                      : "border-[#E8A5A5] bg-[#E8A5A5]/10 text-[#E8A5A5]"
                    : "border-[#E5E5E5] bg-white text-[#666] hover:border-[#DCC8B8]"
                )}
              >
                <IconComponent className="w-4 h-4" />
                <span className="font-medium">{condition.label}</span>
              </button>
            );
          })}
        </div>
        {preferences.healthConditions.some(c => 
          HEALTH_CONDITIONS.find(h => h.id === c)?.riskLevel === "high"
        ) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 bg-[#E8A5A5]/10 border border-[#E8A5A5]/30 rounded-lg p-4"
          >
            <p className="text-sm text-[#E8A5A5] font-medium flex items-center gap-2">
              <Info className="w-4 h-4" />
              We'll prioritize hospitals with advanced care facilities for your safety
            </p>
          </motion.div>
        )}
      </div>

      {/* Travel Flexibility */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4 flex items-center gap-2">
          <Plane className="w-5 h-5 text-[#4A6B8A]" />
          Travel flexibility
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {travelOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setPreferences(prev => ({ ...prev, travelFlexibility: option.id as UserPreferences["travelFlexibility"] }))}
              className={cn(
                "p-4 rounded-xl border-2 transition-all text-left",
                preferences.travelFlexibility === option.id
                  ? "border-[#4A6B8A] bg-[#4A6B8A]/5"
                  : "border-[#E5E5E5] bg-white hover:border-[#DCC8B8]"
              )}
            >
              <p className="font-medium text-[#1A1A1A]">{option.label}</p>
              <p className="text-xs text-[#666]">{option.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Skip option */}
      <div className="text-center">
        <button
          onClick={() => {
            setPreferences({
              budget: "moderate",
              priority: "best-value",
              healthConditions: ["none"],
              travelFlexibility: "flexible",
            });
          }}
          className="text-sm text-[#666] hover:text-[#4A6B8A] underline"
        >
          Skip and use defaults
        </button>
      </div>
    </motion.div>
  );
}

// Step 5: Results
function StepResults({
  selection,
  setSelection,
  preferences,
  hospitals,
  selectedHospital,
  setSelectedHospital,
  activeTab,
  setActiveTab,
}: {
  selection: UserSelection;
  setSelection: React.Dispatch<React.SetStateAction<UserSelection>>;
  preferences: UserPreferences;
  hospitals: Hospital[];
  selectedHospital: Hospital | null;
  setSelectedHospital: (h: Hospital | null) => void;
  activeTab: "hospitals" | "flights" | "stays";
  setActiveTab: (tab: "hospitals" | "flights" | "stays") => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      {/* Summary with Quick Change Dropdowns */}
      <div className="bg-gradient-to-r from-[#4A6B8A]/5 to-[#7CB69D]/5 rounded-2xl p-6 mb-6 border border-[#E5E5E5]">
        <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4">
          {/* Location Dropdown */}
          <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-2 border border-[#DCC8B8]">
            <MapPin className="w-4 h-4 text-[#4A6B8A] flex-shrink-0" />
            <select
              value={selection.residenceCountry?.code || ""}
              onChange={(e) => {
                const country = RESIDENCE_COUNTRIES.find(c => c.code === e.target.value);
                setSelection(prev => ({ ...prev, residenceCountry: country || null }));
                setSelectedHospital(null);
              }}
              className="bg-transparent font-medium text-[#1A1A1A] focus:outline-none cursor-pointer text-sm"
            >
              <option value="" disabled>Select location</option>
              {RESIDENCE_COUNTRIES.map(country => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden sm:block w-px h-6 bg-[#E5E5E5]" />

          {/* Treatment Dropdown */}
          <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-2 border border-[#DCC8B8]">
            <Stethoscope className="w-4 h-4 text-[#4A6B8A] flex-shrink-0" />
            <select
              value={selection.condition?.id || ""}
              onChange={(e) => {
                const condition = CONDITIONS.find(c => c.id === e.target.value);
                setSelection(prev => ({ ...prev, condition: condition || null }));
                setSelectedHospital(null);
              }}
              className="bg-transparent font-medium text-[#1A1A1A] focus:outline-none cursor-pointer text-sm max-w-xs"
            >
              <option value="" disabled>Select treatment</option>
              {CONDITIONS.map(condition => (
                <option key={condition.id} value={condition.id}>
                  {condition.name}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden sm:block w-px h-6 bg-[#E5E5E5]" />

          {/* Scope Dropdown */}
          <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-2 border border-[#DCC8B8]">
            <Globe className="w-4 h-4 text-[#4A6B8A] flex-shrink-0" />
            <select
              value={selection.scope || ""}
              onChange={(e) => {
                setSelection(prev => ({ ...prev, scope: (e.target.value as "domestic" | "international") || null }));
                setSelectedHospital(null);
              }}
              className="bg-transparent font-medium text-[#1A1A1A] focus:outline-none cursor-pointer text-sm"
            >
              <option value="" disabled>Select scope</option>
              <option value="domestic">Domestic Only</option>
              <option value="international">International</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[
          { id: "hospitals" as const, label: "Hospitals", icon: <Building2 className="w-4 h-4" />, count: hospitals.length },
          { id: "flights" as const, label: "Flights", icon: <Plane className="w-4 h-4" />, count: MOCK_FLIGHTS.length },
          { id: "stays" as const, label: "Accommodations", icon: <Building2 className="w-4 h-4" />, count: MOCK_ACCOMMODATIONS.length },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-5 py-3 rounded-full font-medium transition-all whitespace-nowrap",
              activeTab === tab.id
                ? "bg-[#4A6B8A] text-white"
                : "bg-white border border-[#E5E5E5] text-[#666] hover:border-[#4A6B8A]"
            )}
          >
            {tab.icon}
            {tab.label}
            <span className={cn(
              "ml-1 px-2 py-0.5 rounded-full text-xs",
              activeTab === tab.id ? "bg-white/20" : "bg-[#F5F0EB]"
            )}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "hospitals" && (
          <HospitalsTab
            key="hospitals"
            hospitals={hospitals}
            condition={selection.condition!}
            preferences={preferences}
            selectedHospital={selectedHospital}
            setSelectedHospital={setSelectedHospital}
          />
        )}
        {activeTab === "flights" && (
          <FlightsTab key="flights" />
        )}
        {activeTab === "stays" && (
          <AccommodationsTab key="stays" />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Hospitals Tab
function HospitalsTab({
  hospitals,
  condition,
  preferences,
  selectedHospital,
  setSelectedHospital,
}: {
  hospitals: Hospital[];
  condition: Condition;
  preferences: UserPreferences;
  selectedHospital: Hospital | null;
  setSelectedHospital: (h: Hospital | null) => void;
}) {
  const [compareMode, setCompareMode] = React.useState(false);
  const [hospitalsToCompare, setHospitalsToCompare] = React.useState<Hospital[]>([]);
  const [sortBy, setSortBy] = React.useState<"match" | "price" | "trust">("match");

  // Get US hospital for baseline comparison
  const usHospital = MOCK_HOSPITALS.find(h => h.country === "US");
  const usTreatment = usHospital?.treatments.find(t => t.conditionId === condition.id);
  const usBaselineCost = usTreatment?.avgPrice || condition.avgCostRange.max;

  // Calculate smart matches for all hospitals
  const smartMatches = React.useMemo(() => {
    return hospitals.map(hospital => 
      calculateSmartMatch(hospital, condition, preferences, usBaselineCost)
    ).sort((a, b) => {
      if (sortBy === "match") return b.matchScore - a.matchScore;
      if (sortBy === "trust") return b.hospital.credibilityScore - a.hospital.credibilityScore;
      const aTreatment = a.hospital.treatments.find(t => t.conditionId === condition.id);
      const bTreatment = b.hospital.treatments.find(t => t.conditionId === condition.id);
      return (aTreatment?.avgPrice || 0) - (bTreatment?.avgPrice || 0);
    });
  }, [hospitals, condition, preferences, usBaselineCost, sortBy]);

  const toggleHospitalCompare = (hospital: Hospital) => {
    setHospitalsToCompare(prev => {
      if (prev.find(h => h.id === hospital.id)) {
        return prev.filter(h => h.id !== hospital.id);
      }
      if (prev.length >= 3) return prev; // Max 3 hospitals
      return [...prev, hospital];
    });
  };

  if (hospitals.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <Building2 className="w-16 h-16 text-[#DCC8B8] mx-auto mb-4" />
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">No hospitals found</h3>
        <p className="text-[#666]">
          We couldn't find hospitals matching your criteria. Try selecting international scope.
        </p>
      </motion.div>
    );
  }

  // Show compare view
  if (compareMode && hospitalsToCompare.length > 0) {
    return (
      <CompareView
        hospitals={hospitalsToCompare}
        condition={condition}
        usHospital={usHospital}
        usTreatment={usTreatment}
        onBack={() => setCompareMode(false)}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Sort & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#666]">Sort by:</span>
          <div className="flex gap-1 bg-white rounded-lg p-1 border border-[#E5E5E5]">
            {[
              { id: "match" as const, label: "Best Match" },
              { id: "price" as const, label: "Lowest Price" },
              { id: "trust" as const, label: "Trust Score" },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => setSortBy(option.id)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                  sortBy === option.id
                    ? "bg-[#4A6B8A] text-white"
                    : "text-[#666] hover:bg-[#F5F0EB]"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-[#666]">
          <span className="font-medium text-[#4A6B8A]">{smartMatches.length}</span> hospitals match your preferences
        </p>
      </div>

      {/* Compare Action Bar */}
      {hospitalsToCompare.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#4A6B8A] text-white rounded-xl p-4 mb-6 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="font-medium">{hospitalsToCompare.length} hospitals selected</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setHospitalsToCompare([])}
              className="px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-sm"
            >
              Clear
            </button>
            <button
              onClick={() => setCompareMode(true)}
              className="px-4 py-2 rounded-lg bg-white text-[#4A6B8A] font-medium hover:bg-gray-100 transition-colors text-sm flex items-center gap-2"
            >
              Compare Costs
            </button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hospital List with Smart Match Scores */}
        <div className="space-y-4">
          {smartMatches.map((match, index) => {
            const { hospital, matchScore, badges, costBenefit } = match;
            const country = DESTINATION_COUNTRIES.find(c => c.code === hospital.country);
            const isSelected = hospitalsToCompare.find(h => h.id === hospital.id);
            const treatment = hospital.treatments.find(t => t.conditionId === condition.id);
            
            return (
              <motion.div
                key={hospital.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "bg-white rounded-xl p-5 border-2 transition-all relative overflow-hidden",
                  selectedHospital?.id === hospital.id
                    ? "border-[#4A6B8A] shadow-lg"
                    : isSelected
                    ? "border-[#7CB69D]"
                    : "border-[#E5E5E5] hover:border-[#DCC8B8]"
                )}
              >
                {/* Match Score Badge */}
                {index === 0 && sortBy === "match" && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-[#7CB69D] to-[#4A6B8A] text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                    TOP MATCH
                  </div>
                )}

                {/* Smart Match Badges */}
                {badges.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {badges.slice(0, 3).map((badge, i) => (
                      <span
                        key={i}
                        className={cn(
                          "text-xs px-2 py-1 rounded-full font-medium",
                          badge.includes("Top") || badge.includes("Great")
                            ? "bg-[#7CB69D]/20 text-[#7CB69D]"
                            : badge.includes("Risk")
                            ? "bg-[#4A6B8A]/10 text-[#4A6B8A]"
                            : "bg-[#F5F0EB] text-[#666]"
                        )}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-start justify-between mb-3">
                  <div 
                    className="flex-1 cursor-pointer"
                    onClick={() => setSelectedHospital(hospital)}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-[#1A1A1A]">{hospital.name}</h3>
                      {hospital.jciAccredited && (
                        <span className="bg-[#7CB69D]/20 text-[#7CB69D] text-xs px-2 py-0.5 rounded-full font-medium">
                          JCI
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#666]">
                      {hospital.city}, {country?.name}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleHospitalCompare(hospital);
                    }}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ml-3",
                      isSelected
                        ? "bg-[#7CB69D] text-white hover:bg-[#7CB69D]/90"
                        : "bg-[#F5F0EB] text-[#4A6B8A] border border-[#DCC8B8] hover:border-[#4A6B8A] hover:bg-white"
                    )}
                  >
                    {isSelected ? (
                      <span className="flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        Selected
                      </span>
                    ) : (
                      "Compare"
                    )}
                  </button>
                </div>

                {/* Match Score & Stats */}
                <div className="flex items-center gap-4 mb-3">
                  {/* Match Score Circle */}
                  <div className="relative w-12 h-12">
                    <svg className="w-12 h-12 -rotate-90">
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        fill="none"
                        stroke="#E5E5E5"
                        strokeWidth="4"
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        fill="none"
                        stroke={matchScore >= 80 ? "#7CB69D" : matchScore >= 60 ? "#4A6B8A" : "#DCC8B8"}
                        strokeWidth="4"
                        strokeDasharray={`${(matchScore / 100) * 125.6} 125.6`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-[#1A1A1A]">
                      {matchScore}
                    </span>
                  </div>

                  <div className="flex-1 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-xs text-[#999]">Trust</p>
                      <p className="font-bold text-[#4A6B8A]">{hospital.credibilityScore}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#999]">Value</p>
                      <p className="font-bold text-[#7CB69D]">{costBenefit.label}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#999]">Est. Cost</p>
                      <p className="font-bold text-[#1A1A1A]">{treatment ? formatPrice(treatment.avgPrice) : "N/A"}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {hospital.accreditations.slice(0, 3).map((acc) => (
                    <span key={acc} className="bg-[#E5E5E5] text-[#666] text-xs px-2 py-1 rounded">
                      {acc}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Hospital Detail / Map */}
        <div className="lg:sticky lg:top-24 h-fit">
          {selectedHospital ? (
            <HospitalDetail hospital={selectedHospital} condition={condition} />
          ) : (
            <div className="bg-white rounded-xl p-8 border border-[#E5E5E5] text-center">
              <Building2 className="w-12 h-12 text-[#DCC8B8] mx-auto mb-4" />
              <p className="text-[#666] mb-4">Select a hospital to view details</p>
              <p className="text-sm text-[#999]">
                Hospitals are ranked based on your preferences
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Plus icon component
function Plus({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

// Compare View Component - Shows US vs International comparison
function CompareView({
  hospitals,
  condition,
  usHospital,
  usTreatment,
  onBack,
}: {
  hospitals: Hospital[];
  condition: Condition;
  usHospital?: Hospital;
  usTreatment?: Hospital["treatments"][0];
  onBack: () => void;
}) {
  // Calculate US baseline cost
  const usAvgCost = usTreatment?.avgPrice || condition.avgCostRange.max;
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#4A6B8A] font-medium hover:underline"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to hospitals
        </button>
        <h2 className="text-xl font-bold text-[#1A1A1A]">Cost Comparison</h2>
      </div>

      {/* US Baseline Card */}
      <div className="bg-gradient-to-r from-[#E8A5A5]/20 to-[#E8A5A5]/5 border-2 border-[#E8A5A5]/30 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#E8A5A5]/20 rounded-lg flex items-center justify-center font-bold text-[#E8A5A5]">US</div>
            <div>
              <p className="text-sm text-[#666]">US Baseline Cost</p>
              <p className="text-sm text-[#999]">{condition.name}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-[#E8A5A5]">{formatPrice(usAvgCost)}</p>
            <p className="text-xs text-[#999]">Average cost in United States</p>
          </div>
        </div>
        {usHospital && (
          <div className="mt-4 pt-4 border-t border-[#E8A5A5]/20">
            <p className="text-xs text-[#666]">
              Based on: {usHospital.name}, {usHospital.city}
            </p>
          </div>
        )}
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hospitals.map((hospital, index) => {
          const treatment = hospital.treatments.find(t => t.conditionId === condition.id);
          const country = DESTINATION_COUNTRIES.find(c => c.code === hospital.country);
          const savings = treatment ? usAvgCost - treatment.avgPrice : 0;
          const savingsPercent = treatment ? Math.round((savings / usAvgCost) * 100) : 0;
          
          return (
            <motion.div
              key={hospital.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className="bg-white rounded-2xl border-2 border-[#E5E5E5] overflow-hidden"
            >
              {/* Savings Banner */}
              {savingsPercent > 0 && (
                <div className="bg-[#7CB69D] text-white px-4 py-2 text-center">
                  <span className="font-bold">Save {savingsPercent}%</span>
                  <span className="text-white/80 text-sm ml-2">({formatPrice(savings)})</span>
                </div>
              )}
              
              <div className="p-5">
                {/* Hospital Header */}
                <div className="mb-4">
                  <h3 className="font-bold text-[#1A1A1A] text-sm">{hospital.name}</h3>
                  <p className="text-xs text-[#666]">{hospital.city}, {country?.name}</p>
                </div>

                {/* Cost */}
                <div className="bg-[#F5F0EB] rounded-xl p-4 mb-4">
                  <p className="text-xs text-[#999] mb-1">Treatment Cost</p>
                  <p className="text-2xl font-bold text-[#1A1A1A]">
                    {treatment ? formatPrice(treatment.avgPrice) : "N/A"}
                  </p>
                  {treatment && (
                    <p className="text-xs text-[#666] mt-1">
                      Range: {formatPrice(treatment.minPrice)} - {formatPrice(treatment.maxPrice)}
                    </p>
                  )}
                </div>

                {/* Visual Comparison Bar */}
                {treatment && (
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-[#999] mb-1">
                      <span>Cost vs US</span>
                      <span>{Math.round((treatment.avgPrice / usAvgCost) * 100)}% of US cost</span>
                    </div>
                    <div className="h-3 bg-[#E5E5E5] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((treatment.avgPrice / usAvgCost) * 100, 100)}%` }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        className="h-full bg-[#7CB69D] rounded-full"
                      />
                    </div>
                  </div>
                )}

                {/* Details */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#666]">Trust Score</span>
                    <span className="font-medium text-[#4A6B8A] flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      {hospital.credibilityScore}/100
                    </span>
                  </div>
                  {treatment?.includesStay && (
                    <div className="flex items-center justify-between">
                      <span className="text-[#666]">Hospital Stay</span>
                      <span className="font-medium text-[#7CB69D]">{treatment.stayDays} days included</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-[#666]">Visa</span>
                    <span className={cn(
                      "font-medium",
                      country?.visaEase === "easy" ? "text-[#7CB69D]" : "text-[#DCC8B8]"
                    )}>
                      {country?.visaEase === "easy" ? "Easy" : country?.visaEase === "moderate" ? "Moderate" : "Complex"}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Total Cost Breakdown */}
      <div className="mt-8 bg-white rounded-2xl border border-[#E5E5E5] p-6">
        <h3 className="font-bold text-lg text-[#1A1A1A] mb-4">Full Cost Breakdown (Estimated)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E5E5E5]">
                <th className="text-left py-3 text-[#666] font-medium">Hospital</th>
                <th className="text-right py-3 text-[#666] font-medium">Treatment</th>
                <th className="text-right py-3 text-[#666] font-medium">Est. Flight</th>
                <th className="text-right py-3 text-[#666] font-medium">Est. Stay (7 nights)</th>
                <th className="text-right py-3 text-[#666] font-medium">Total</th>
                <th className="text-right py-3 text-[#666] font-medium">vs US</th>
              </tr>
            </thead>
            <tbody>
              {/* US Row */}
              <tr className="border-b border-[#E5E5E5] bg-[#E8A5A5]/5">
                <td className="py-3">
                  <span className="font-medium">United States</span>
                </td>
                <td className="text-right py-3 font-medium">{formatPrice(usAvgCost)}</td>
                <td className="text-right py-3 text-[#666]">-</td>
                <td className="text-right py-3 text-[#666]">-</td>
                <td className="text-right py-3 font-bold text-[#E8A5A5]">{formatPrice(usAvgCost)}</td>
                <td className="text-right py-3 text-[#666]">Baseline</td>
              </tr>
              {hospitals.map((hospital) => {
                const treatment = hospital.treatments.find(t => t.conditionId === condition.id);
                const country = DESTINATION_COUNTRIES.find(c => c.code === hospital.country);
                const treatmentCost = treatment?.avgPrice || 0;
                const flightCost = 800; // Estimate
                const stayCost = 70 * 7; // $70/night * 7 nights
                const totalCost = treatmentCost + flightCost + stayCost;
                const savings = usAvgCost - totalCost;
                
                return (
                  <tr key={hospital.id} className="border-b border-[#E5E5E5]">
                    <td className="py-3">
                      <span className="font-medium">{hospital.name}</span>
                    </td>
                    <td className="text-right py-3">{formatPrice(treatmentCost)}</td>
                    <td className="text-right py-3 text-[#666]">{formatPrice(flightCost)}</td>
                    <td className="text-right py-3 text-[#666]">{formatPrice(stayCost)}</td>
                    <td className="text-right py-3 font-bold">{formatPrice(totalCost)}</td>
                    <td className="text-right py-3">
                      {savings > 0 ? (
                        <span className="text-[#7CB69D] font-medium">-{formatPrice(savings)}</span>
                      ) : (
                        <span className="text-[#E8A5A5]">+{formatPrice(Math.abs(savings))}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#999] mt-4">
          * Flight and accommodation costs are estimates. Actual costs may vary based on booking time and preferences.
        </p>
      </div>
    </motion.div>
  );
}

// Hospital Detail Component
function HospitalDetail({ hospital, condition }: { hospital: Hospital; condition: Condition }) {
  const treatment = hospital.treatments.find(t => t.conditionId === condition.id);
  const country = DESTINATION_COUNTRIES.find(c => c.code === hospital.country);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl border border-[#E5E5E5] overflow-hidden"
    >
      {/* Map (in-page) */}
      <div className="h-48 bg-[#E5E5E5] relative">
        <GoogleMap
          lat={hospital.coordinates.lat}
          lng={hospital.coordinates.lng}
          title={hospital.name}
          className="w-full h-full"
          zoom={14}
        />
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${hospital.coordinates.lat},${hospital.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-3 bg-white px-3 py-1.5 rounded-lg shadow-md text-sm font-medium text-[#4A6B8A] flex items-center gap-1 hover:bg-[#F5F0EB]"
        >
          <ExternalLink className="w-4 h-4" />
          Open in Maps
        </a>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-bold text-xl text-[#1A1A1A]">{hospital.name}</h3>
            <p className="text-[#666] flex items-center gap-1 text-sm">
              {country?.flag} {hospital.city}, {country?.name}
            </p>
          </div>
          <div className="flex items-center gap-1 bg-[#4A6B8A]/10 px-3 py-1 rounded-full">
            <Shield className="w-4 h-4 text-[#4A6B8A]" />
            <span className="font-bold text-[#4A6B8A]">{hospital.credibilityScore}</span>
          </div>
        </div>

        {/* Accreditations */}
        <div className="mb-4">
          <p className="text-xs text-[#999] mb-2">Accreditations</p>
          <div className="flex flex-wrap gap-2">
            {hospital.accreditations.map((acc) => (
              <span key={acc} className="bg-[#7CB69D]/20 text-[#7CB69D] text-xs px-2 py-1 rounded font-medium">
                {acc}
              </span>
            ))}
          </div>
        </div>

        {/* Treatment Pricing */}
        {treatment && (
          <div className="bg-[#F5F0EB] rounded-lg p-4 mb-4">
            <p className="text-xs text-[#999] mb-2">Treatment: {condition.name}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-bold text-[#1A1A1A]">{formatPrice(treatment.avgPrice)}</p>
                <p className="text-xs text-[#666]">
                  Range: {formatPrice(treatment.minPrice)} - {formatPrice(treatment.maxPrice)}
                </p>
              </div>
              {treatment.includesStay && (
                <div className="text-right">
                  <p className="text-sm font-medium text-[#7CB69D]">Hospital Stay Included</p>
                  <p className="text-xs text-[#666]">{treatment.stayDays} days</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Lead Doctor */}
        {hospital.leadDoctors[0] && (
          <div className="border-t border-[#E5E5E5] pt-4 mb-4">
            <p className="text-xs text-[#999] mb-2">Lead Specialist</p>
            <div className="flex items-center gap-3">
              <img
                src={hospital.leadDoctors[0].photo}
                alt={hospital.leadDoctors[0].name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-[#1A1A1A]">{hospital.leadDoctors[0].name}</p>
                <p className="text-xs text-[#666]">{hospital.leadDoctors[0].specialization}</p>
                <p className="text-xs text-[#999]">{hospital.leadDoctors[0].experience} years experience</p>
              </div>
            </div>
          </div>
        )}

        {/* Contact */}
        <div className="flex gap-2">
          <a
            href={`tel:${hospital.phone}`}
            className="flex-1 flex items-center justify-center gap-2 bg-[#4A6B8A] text-white py-3 rounded-lg font-medium hover:bg-[#3D5A73] transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call
          </a>
          <a
            href={`mailto:${hospital.email}`}
            className="flex-1 flex items-center justify-center gap-2 border border-[#4A6B8A] text-[#4A6B8A] py-3 rounded-lg font-medium hover:bg-[#4A6B8A]/5 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Email
          </a>
          <a
            href={hospital.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-[#E5E5E5] text-[#666] px-4 py-3 rounded-lg hover:bg-[#F5F0EB] transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

// Flights Tab
function FlightsTab() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      <div className="bg-[#4A6B8A]/10 rounded-xl p-4 mb-4">
        <div className="flex items-center gap-2 text-[#4A6B8A]">
          <Info className="w-5 h-5" />
          <p className="text-sm">Flight prices are estimates. Select a hospital first to see accurate flight options.</p>
        </div>
      </div>

      {MOCK_FLIGHTS.map((flight, index) => (
        <motion.div
          key={flight.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-xl p-5 border border-[#E5E5E5] hover:border-[#DCC8B8] transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#F5F0EB] rounded-lg flex items-center justify-center">
                <Plane className="w-6 h-6 text-[#4A6B8A]" />
              </div>
              <div>
                <p className="font-bold text-[#1A1A1A]">{flight.airline}</p>
                <p className="text-sm text-[#666]">
                  {flight.departureCity} → {flight.arrivalCity}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-[#1A1A1A]">{formatPrice(flight.price)}</p>
              <p className="text-xs text-[#999]">per person</p>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#E5E5E5]">
            <div className="flex items-center gap-4 text-sm text-[#666]">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {flight.duration}
              </span>
              <span>{flight.stops === 0 ? "Direct" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}</span>
            </div>
            <a
              href={flight.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A6B8A] font-medium text-sm hover:underline flex items-center gap-1"
            >
              Book Now <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

// Accommodations Tab
function AccommodationsTab() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {MOCK_ACCOMMODATIONS.map((acc, index) => (
        <motion.div
          key={acc.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-xl overflow-hidden border border-[#E5E5E5] hover:border-[#DCC8B8] transition-all"
        >
          <div className="h-40 relative">
            <img
              src={acc.images[0]}
              alt={acc.name}
              className="w-full h-full object-cover"
            />
            {acc.medicalFriendly && (
              <span className="absolute top-3 left-3 bg-[#7CB69D] text-white text-xs px-2 py-1 rounded-full font-medium">
                Medical Friendly
              </span>
            )}
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-bold text-[#1A1A1A]">{acc.name}</h3>
                <p className="text-xs text-[#666] capitalize">{acc.type.replace("-", " ")}</p>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="font-medium text-sm">{acc.rating}</span>
              </div>
            </div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-[#666] flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {acc.distanceToHospital} from hospital
              </p>
              <p className="font-bold text-[#1A1A1A]">
                {formatPrice(acc.pricePerNight)}<span className="text-xs font-normal text-[#999]">/night</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-1 mb-3">
              {acc.amenities.slice(0, 3).map((amenity) => (
                <span key={amenity} className="bg-[#F5F0EB] text-[#666] text-xs px-2 py-1 rounded">
                  {amenity}
                </span>
              ))}
            </div>
            <a
              href={acc.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#4A6B8A] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#3D5A73] transition-colors"
            >
              View Details <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

// Credibility Explainer Component
function CredibilityExplainer() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="mt-12 max-w-2xl mx-auto">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white rounded-xl border border-[#E5E5E5] hover:border-[#DCC8B8] transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#4A6B8A]/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-[#4A6B8A]" />
          </div>
          <div className="text-left">
            <p className="font-medium text-[#1A1A1A]">How we verify hospital quality</p>
            <p className="text-sm text-[#666]">Our trust score methodology</p>
          </div>
        </div>
        <ChevronRight className={cn("w-5 h-5 text-[#999] transition-transform", isOpen && "rotate-90")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white border border-t-0 border-[#E5E5E5] rounded-b-xl p-6">
              <p className="text-sm text-[#666] mb-4">
                We use multiple verified data sources to calculate each hospital's trust score, 
                ensuring you get accurate quality information beyond just online reviews.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CREDIBILITY_METRICS.map((metric) => (
                  <div key={metric.id} className="flex items-start gap-3">
                    <span className="text-2xl">{metric.icon}</span>
                    <div>
                      <p className="font-medium text-[#1A1A1A] text-sm">{metric.name}</p>
                      <p className="text-xs text-[#666]">{metric.description}</p>
                      <div className="mt-1 flex items-center gap-1">
                        <div className="h-1 bg-[#E5E5E5] rounded-full flex-1 max-w-[60px]">
                          <div 
                            className="h-1 bg-[#4A6B8A] rounded-full" 
                            style={{ width: `${metric.weight}%` }}
                          />
                        </div>
                        <span className="text-xs text-[#999]">{metric.weight}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
