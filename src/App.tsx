/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Briefcase, GraduationCap, Users, Heart, Phone, Languages, Printer } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const translations = {
  en: {
    title: "Software Engineer",
    personalDetails: "Personal Details",
    fullName: "Full Name",
    dob: "Date of Birth",
    height: "Height",
    religion: "Religion/Caste",
    complexion: "Complexion",
    complexionValue: "Fair",
    languages: "Languages",
    currentLocation: "Current Location",
    education: "Education",
    profession: "Profession",
    currentEmployer: "Current Employer",
    client: "Client",
    role: "Role",
    totalExperience: "Total Experience",
    technicalSkills: "Technical Skills",
    familyDetails: "Family Details",
    fatherName: "Father's Name",
    fatherOcc: "Father's Occupation",
    motherName: "Mother's Name",
    motherOcc: "Mother's Occupation",
    siblings: "Siblings",
    lifestyle: "Lifestyle & Preferences",
    diet: "Diet",
    smokeDrink: "Smoke/Drink",
    personality: "Personality",
    contactDetails: "Contact Details",
    mobile: "Mobile",
    address: "Address",
    aboutMe: "About Me",
    aboutMeText: "I am a dedicated and career-focused professional currently working as a Software Engineer in Jamshedpur. I believe in maintaining a balance between professional growth and family values. Being family-oriented, I value respect and simplicity in life. I am looking for a partner who shares similar values and is ready to build a beautiful future together based on mutual understanding and respect.",
    tip: "Tip: Use your browser's print function (Ctrl+P) to save or print this biodata.",
    printButton: "Print Biodata",
    toggle: "हिंदी में देखें",
    business: "Business",
    homemaker: "Homemaker",
    brothers: "2 Brother, 1 Sister",
    vegNonVeg: "Veg / Non-Veg",
    noNo: "No / No",
    personalityText: "Responsible, Career-focused, Family-oriented, Simple and practical lifestyle"
  },
  hi: {
    title: "सॉफ्टवेयर इंजीनियर",
    personalDetails: "व्यक्तिगत विवरण",
    fullName: "पूरा नाम",
    dob: "जन्म तिथि",
    height: "कद",
    religion: "धर्म/जाति",
    complexion: "रंग",
    complexionValue: "गोरा",
    languages: "भाषाएं",
    currentLocation: "वर्तमान स्थान",
    education: "शिक्षा",
    profession: "व्यवसाय",
    currentEmployer: "वर्तमान नियोक्ता",
    client: "क्लाइंट",
    role: "भूमिका",
    totalExperience: "कुल अनुभव",
    technicalSkills: "तकनीकी कौशल",
    familyDetails: "पारिवारिक विवरण",
    fatherName: "पिता का नाम",
    fatherOcc: "पिता का व्यवसाय",
    motherName: "माता का नाम",
    motherOcc: "माता का व्यवसाय",
    siblings: "भाई-बहन",
    lifestyle: "जीवनशैली और प्राथमिकताएं",
    diet: "आहार",
    smokeDrink: "धूम्रपान/शराब",
    personality: "व्यक्तित्व",
    contactDetails: "संपर्क विवरण",
    mobile: "मोबाइल",
    address: "पता",
    aboutMe: "मेरे बारे में",
    aboutMeText: "मैं जमशेदपुर में सॉफ्टवेयर इंजीनियर के रूप में कार्यरत एक समर्पित और करियर-उन्मुख पेशेवर हूं। मैं व्यावसायिक विकास और पारिवारिक मूल्यों के बीच संतुलन बनाए रखने में विश्वास रखता हूं। परिवार-उन्मुख होने के नाते, मैं जीवन में सम्मान और सादगी को महत्व देता हूं। मैं एक ऐसे साथी की तलाश में हूं जो समान मूल्यों को साझा करता हो और आपसी समझ और सम्मान के आधार पर एक साथ सुंदर भविष्य बनाने के लिए तैयार हो।",
    tip: "सुझाव: इस बायोडाटा को सहेजने या प्रिंट करने के लिए अपने ब्राउज़र के प्रिंट फ़ंक्शन (Ctrl+P) का उपयोग करें।",
    printButton: "बायोडाटा प्रिंट करें",
    toggle: "View in English",
    business: "व्यवसाय",
    homemaker: "गृहिणी",
    brothers: "2 भाई, 1 बहन",
    vegNonVeg: "शाकाहारी / मांसाहारी",
    noNo: "नहीं / नहीं",
    personalityText: "जिम्मेदार, करियर-केंद्रित, परिवार-उन्मुख, सरल और व्यावहारिक जीवनशैली"
  }
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#FFFDF5] py-8 px-4 sm:px-6 lg:px-8 font-sans text-stone-800 print:bg-white print:p-0">
      {/* Action Buttons */}
      <div className="max-w-3xl mx-auto mb-6 flex justify-end gap-3 print:hidden">
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors shadow-sm font-medium"
        >
          <Printer size={18} />
          <span>{t.printButton}</span>
        </button>
        <button
          onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-amber-200 text-amber-800 rounded-lg hover:bg-amber-50 transition-colors shadow-sm font-medium"
        >
          <Languages size={18} />
          <span>{t.toggle}</span>
        </button>
      </div>

      {/* Biodata Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto bg-white shadow-2xl border border-amber-100 rounded-xl overflow-hidden print:shadow-none print:border-none print:m-0"
      >
        {/* Header Section - Divine Theme */}
        <div className="bg-gradient-to-br from-amber-800 via-orange-700 to-amber-900 text-white p-6 sm:p-10 text-center relative overflow-hidden">
          {/* Divine Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border-[20px] border-white/30 blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-white/20 rotate-45"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-white/20 -rotate-45"></div>
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
            {/* Profile Image */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-amber-200/50 overflow-hidden shadow-2xl bg-amber-100/10 backdrop-blur-sm">
                <img 
                  src="https://res.cloudinary.com/dltv9p78v/image/upload/v1741011202/user_uploads/q8v9y7rbj2wijz6z2lt2js/v0_1741011201173.png" 
                  alt="Chhotu Kumar Sah" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative Ring */}
              <div className="absolute -inset-2 rounded-full border border-amber-200/30 animate-pulse"></div>
            </motion.div>

            <div className="text-center md:text-left">
              <p className="text-amber-200/80 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 font-serif">॥ श्री गणेशाय नमः ॥</p>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold uppercase tracking-tight sm:tracking-[0.2em] mb-2 drop-shadow-lg px-2 break-words">
                Chhotu Kumar Sah
              </h2>
              <p className="text-amber-100 italic text-lg sm:text-xl font-light tracking-wide">{t.title}</p>
            </div>
          </div>
        </div>

      <div className="p-5 sm:p-8 space-y-8 sm:space-y-10">
          
          {/* Personal Details */}
          <section>
            <div className="flex items-center gap-3 border-b-2 border-amber-600 pb-2 mb-4">
              <Users className="text-amber-700" size={24} />
              <h3 className="text-xl font-bold uppercase tracking-wider text-amber-900">{t.personalDetails}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              <DetailItem label={t.fullName} value="Chhotu Kumar Sah" />
              <DetailItem label={t.dob} value="10/09/1998" />
              <DetailItem label={t.height} value="5'8&quot;" />
              <DetailItem label={t.religion} value="Hindu / Teli" />
              <DetailItem label={t.complexion} value={t.complexionValue} />
              <DetailItem label={t.languages} value="Hindi, English" />
              <div className="sm:col-span-2">
                <DetailItem label={t.currentLocation} value="Jamshedpur, Jharkhand, India" />
              </div>
            </div>
          </section>

          {/* Education */}
          <section>
            <div className="flex items-center gap-3 border-b-2 border-amber-600 pb-2 mb-4">
              <GraduationCap className="text-amber-700" size={24} />
              <h3 className="text-xl font-bold uppercase tracking-wider text-amber-900">{t.education}</h3>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start border-l-4 border-amber-200 pl-4 py-1">
                <div>
                  <h4 className="font-bold text-lg text-amber-900">MCA (Computers)</h4>
                  <p className="text-stone-600">Arka Jain University</p>
                </div>
                <div className="text-right mt-1 sm:mt-0">
                  <span className="bg-amber-50 text-amber-800 px-3 py-1 rounded text-sm font-semibold border border-amber-100">2021 | Grade: 9/10</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start border-l-4 border-amber-200 pl-4 py-1">
                <div>
                  <h4 className="font-bold text-lg text-amber-900">BCA (Computers)</h4>
                  <p className="text-stone-600">Jain College</p>
                </div>
                <div className="text-right mt-1 sm:mt-0">
                  <span className="bg-amber-50 text-amber-800 px-3 py-1 rounded text-sm font-semibold border border-amber-100">2019 | 69%</span>
                </div>
              </div>
            </div>
          </section>

          {/* Profession */}
          <section>
            <div className="flex items-center gap-3 border-b-2 border-amber-600 pb-2 mb-4">
              <Briefcase className="text-amber-700" size={24} />
              <h3 className="text-xl font-bold uppercase tracking-wider text-amber-900">{t.profession}</h3>
            </div>
            <div className="space-y-6">
              <div>
                <p className="mb-2"><span className="font-bold text-amber-900">{t.currentEmployer}:</span> Napasoft (since Sep 2022)</p>
                <p className="mb-2"><span className="font-bold text-amber-900">{t.client}:</span> Tata Steel</p>
                <p className="mb-2"><span className="font-bold text-amber-900">{t.role}:</span> Software Engineer (Enterprise Web Applications)</p>
                <p className="mb-4"><span className="font-bold text-amber-900">{t.totalExperience}:</span> 3+ Years</p>
                
                <div className="mt-4">
                  <h4 className="font-bold mb-2 text-amber-800 underline decoration-amber-200 underline-offset-4">{t.technicalSkills}:</h4>
                  <div className="flex flex-wrap gap-2">
                    {['ASP.NET Core', 'React.js', 'SQL Server', 'Oracle', 'JavaScript', 'jQuery'].map(skill => (
                      <span key={skill} className="text-xs bg-amber-50 border border-amber-100 px-2 py-1 rounded text-amber-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Family Details */}
          <section>
            <div className="flex items-center gap-3 border-b-2 border-amber-600 pb-2 mb-4">
              <Users className="text-amber-700" size={24} />
              <h3 className="text-xl font-bold uppercase tracking-wider text-amber-900">{t.familyDetails}</h3>
            </div>
            <div className="grid grid-cols-1 gap-y-4">
              <DetailItem label={t.fatherName} value="Kanhaiya Sah" />
              <DetailItem label={t.fatherOcc} value={t.business} />
              <DetailItem label={t.motherName} value="Shyama Devi" />
              <DetailItem label={t.motherOcc} value={t.homemaker} />
              <DetailItem label={t.siblings} value={t.brothers} />
            </div>
          </section>

          {/* Lifestyle & Preferences */}
          <section>
            <div className="flex items-center gap-3 border-b-2 border-amber-600 pb-2 mb-4">
              <Heart className="text-amber-700" size={24} />
              <h3 className="text-xl font-bold uppercase tracking-wider text-amber-900">{t.lifestyle}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              <DetailItem label={t.diet} value={t.vegNonVeg} />
              <DetailItem label={t.smokeDrink} value={t.noNo} />
              <div className="sm:col-span-2">
                <DetailItem label={t.personality} value={t.personalityText} />
              </div>
            </div>
          </section>

          {/* Contact Details */}
          <section className="bg-amber-50/50 p-6 rounded-lg border border-amber-200">
            <div className="flex items-center gap-3 border-b border-amber-300 pb-2 mb-4">
              <Phone className="text-amber-800" size={20} />
              <h3 className="text-lg font-bold uppercase tracking-wider text-amber-900">{t.contactDetails}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <DetailItem 
                label={t.mobile} 
                value="+91 82103 52575" 
                href="tel:+918210352575"
              />
              <DetailItem label={t.address} value="Jamshedpur, Jharkhand" />
            </div>
          </section>

          {/* About Me */}
          <section className="pt-4">
            <h3 className="text-lg font-bold italic mb-3 text-amber-800">{t.aboutMe}:</h3>
            <p className="text-stone-700 leading-relaxed text-justify">
              {t.aboutMeText}
            </p>
          </section>

        </div>
      </motion.div>

      {/* Print Instructions (Visible only on screen) */}
      <div className="max-w-3xl mx-auto mt-8 text-center text-amber-600/60 text-sm print:hidden">
        {t.tip}
      </div>
    </div>
  );
}

function DetailItem({ label, value, isPlaceholder = false, href }: { label: string, value: string, isPlaceholder?: boolean, href?: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] sm:text-xs font-semibold text-stone-500 uppercase tracking-tighter">{label}</span>
      {href ? (
        <a 
          href={href}
          className={`text-sm sm:text-base ${isPlaceholder ? 'text-stone-400 italic' : 'text-stone-900 font-medium'} hover:text-amber-700 transition-colors break-words`}
        >
          {value}
        </a>
      ) : (
        <span className={`text-sm sm:text-base ${isPlaceholder ? 'text-stone-400 italic' : 'text-stone-900 font-medium'} break-words`}>
          {value}
        </span>
      )}
    </div>
  );
}
