import React, { useState } from 'react';
import { AlertCircle, Phone, MessageCircle, MapPin, Home, Shield, Heart, Menu, Globe, FileText, Users } from 'lucide-react';

export default function KahoApp() {
  const [language, setLanguage] = useState('english');
  const [currentSection, setCurrentSection] = useState('home');

  const translations = {
    english: {
      title: 'Kaho',
      subtitle: 'Confide. We Listen. You Matter.',
      quickExit: 'Quick Exit',
      home: 'Home',
      helplines: 'Helplines',
      resources: 'Resources',
      safety: 'Safety Plan',
      stories: 'Stories',
      welcomeTitle: 'You Are Not Alone',
      welcomeText: 'Kaho is a safe space for young people facing boundary violations, abuse, or harm. Everything here is confidential and designed with your safety in mind.',
      emergencyTitle: 'In Immediate Danger?',
      emergencyText: 'If you are in immediate danger, please call emergency services or use the helpline numbers below.',
      helplineTitle: 'Crisis Helplines',
      resourceTitle: 'Find Support Near You',
      safetyTitle: 'Create Your Safety Plan',
      storiesTitle: 'You Are Not Alone - Real Stories',
      consent: 'Remember: Your body is yours. Your voice matters. You deserve safety.',
    },
    urdu: {
      title: 'کہو',
      subtitle: 'اعتماد کریں۔ ہم سنتے ہیں۔ آپ اہم ہیں۔',
      quickExit: 'فوری باہر نکلیں',
      home: 'گھر',
      helplines: 'ہیلپ لائنز',
      resources: 'وسائل',
      safety: 'حفاظتی منصوبہ',
      stories: 'کہانیاں',
      welcomeTitle: 'آپ اکیلے نہیں ہیں',
      welcomeText: 'کہو ان نوجوانوں کے لیے ایک محفوظ جگہ ہے جو حدود کی خلاف ورزی، بدسلوکی یا نقصان کا سامنا کر رہے ہیں۔ یہاں سب کچھ خفیہ ہے۔',
      emergencyTitle: 'فوری خطرے میں؟',
      emergencyText: 'اگر آپ فوری خطرے میں ہیں تو براہ کرم ایمرجنسی سروسز یا نیچے دیے گئے نمبرز پر کال کریں۔',
      helplineTitle: 'بحرانی ہیلپ لائنز',
      resourceTitle: 'اپنے قریب مدد تلاش کریں',
      safetyTitle: 'اپنا حفاظتی منصوبہ بنائیں',
      storiesTitle: 'آپ اکیلے نہیں - حقیقی کہانیاں',
      consent: 'یاد رکھیں: آپ کا جسم آپ کا ہے۔ آپ کی آواز اہم ہے۔ آپ حفاظت کے مستحق ہیں۔',
    },
    punjabi: {
      title: 'ਕਹੋ',
      subtitle: 'ਭਰੋਸਾ ਕਰੋ। ਅਸੀਂ ਸੁਣਦੇ ਹਾਂ। ਤੁਸੀਂ ਮਹੱਤਵਪੂਰਨ ਹੋ।',
      quickExit: 'ਤੇਜ਼ੀ ਨਾਲ ਬਾਹਰ',
      home: 'ਘਰ',
      helplines: 'ਹੈਲਪਲਾਈਨਾਂ',
      resources: 'ਸਰੋਤ',
      safety: 'ਸੁਰੱਖਿਆ ਯੋਜਨਾ',
      stories: 'ਕਹਾਣੀਆਂ',
      welcomeTitle: 'ਤੁਸੀਂ ਇਕੱਲੇ ਨਹੀਂ ਹੋ',
      welcomeText: 'ਕਹੋ ਉਨ੍ਹਾਂ ਨੌਜਵਾਨਾਂ ਲਈ ਇੱਕ ਸੁਰੱਖਿਅਤ ਥਾਂ ਹੈ ਜੋ ਸੀਮਾ ਉਲੰਘਣਾਂ, ਦੁਰਵਿਵਹਾਰ ਜਾਂ ਨੁਕਸਾਨ ਦਾ ਸਾਹਮਣਾ ਕਰ ਰਹੇ ਹਨ।',
      emergencyTitle: 'ਤੁਰੰਤ ਖ਼ਤਰੇ ਵਿੱਚ?',
      emergencyText: 'ਜੇ ਤੁਸੀਂ ਤੁਰੰਤ ਖ਼ਤਰੇ ਵਿੱਚ ਹੋ, ਤਾਂ ਕਿਰਪਾ ਕਰਕੇ ਐਮਰਜੈਂਸੀ ਸੇਵਾਵਾਂ ਨੂੰ ਕਾਲ ਕਰੋ।',
      helplineTitle: 'ਸੰਕਟ ਹੈਲਪਲਾਈਨਾਂ',
      resourceTitle: 'ਆਪਣੇ ਨੇੜੇ ਸਹਾਇਤਾ ਲੱਭੋ',
      safetyTitle: 'ਆਪਣੀ ਸੁਰੱਖਿਆ ਯੋਜਨਾ ਬਣਾਓ',
      storiesTitle: 'ਤੁਸੀਂ ਇਕੱਲੇ ਨਹੀਂ - ਅਸਲ ਕਹਾਣੀਆਂ',
      consent: 'ਯਾਦ ਰੱਖੋ: ਤੁਹਾਡਾ ਸਰੀਰ ਤੁਹਾਡਾ ਹੈ। ਤੁਹਾਡੀ ਆਵਾਜ਼ ਮਾਇਨੇ ਰੱਖਦੀ ਹੈ।',
    }
  };

  const t = translations[language];

  // Helpline data
  const helplines = [
    { name: 'Madadgar National Helpline', number: '1098', available: '24/7', icon: Phone },
    { name: 'Rozan Helpline', number: '0800-22444', available: '9 AM - 5 PM', icon: MessageCircle },
    { name: 'Aurat Foundation', number: '051-2652119', available: 'Mon-Fri 9-5', icon: Heart },
    { name: 'War Against Rape', number: '042-35952828', available: '24/7', icon: Shield },
  ];

  // Resources data
  const resources = [
    { name: 'War Against Rape (Lahore)', location: 'Lahore', type: 'Crisis Center', contact: '042-35952828' },
    { name: 'Panah Shelter (Karachi)', location: 'Karachi', type: 'Women Shelter', contact: '021-34547659' },
    { name: 'Aurat Foundation (Islamabad)', location: 'Islamabad', type: 'Legal Aid', contact: '051-2652119' },
    { name: 'Rozan (Multiple Cities)', location: 'Nationwide', type: 'Counseling', contact: '0800-22444' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-purple-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {t.title}
            </h1>
            <p className="text-sm text-gray-600 mt-1">{t.subtitle}</p>
          </div>
          
          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-purple-600" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="border border-purple-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="english">English</option>
              <option value="urdu">اردو</option>
              <option value="punjabi">ਪੰਜਾਬੀ</option>
            </select>
          </div>
        </div>

        {/* Navigation */}
        <nav className="max-w-6xl mx-auto px-4 pb-4">
          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'home', label: t.home, icon: Home },
              { id: 'helplines', label: t.helplines, icon: Phone },
              { id: 'resources', label: t.resources, icon: MapPin },
              { id: 'safety', label: t.safety, icon: Shield },
              { id: 'stories', label: t.stories, icon: Users },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                  currentSection === item.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Home Section */}
        {currentSection === 'home' && (
          <div className="space-y-6">
            {/* Welcome Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-purple-100">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 rounded-full p-3">
                  <Heart className="w-8 h-8 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">{t.welcomeTitle}</h2>
                  <p className="text-gray-600 leading-relaxed">{t.welcomeText}</p>
                  <div className="mt-4 p-4 bg-pink-50 rounded-lg border border-pink-200">
                    <p className="text-sm text-pink-800 font-medium">{t.consent}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Alert */}
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-red-900 mb-2">{t.emergencyTitle}</h3>
                  <p className="text-red-800 mb-4">{t.emergencyText}</p>
                  <div className="flex flex-wrap gap-3">
                    <a href="tel:15" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all inline-flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Emergency: 15
                    </a>
                    <a href="tel:1098" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all inline-flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Helpline: 1098
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Access Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <button
                onClick={() => setCurrentSection('helplines')}
                className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all text-left"
              >
                <Phone className="w-8 h-8 mb-3" />
                <h3 className="text-xl font-bold mb-2">Crisis Helplines</h3>
                <p className="text-purple-100 text-sm">Talk to trained counselors 24/7</p>
              </button>

              <button
                onClick={() => setCurrentSection('resources')}
                className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all text-left"
              >
                <MapPin className="w-8 h-8 mb-3" />
                <h3 className="text-xl font-bold mb-2">Find Resources</h3>
                <p className="text-pink-100 text-sm">Shelters, counseling, legal aid</p>
              </button>

              <button
                onClick={() => setCurrentSection('safety')}
                className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all text-left"
              >
                <Shield className="w-8 h-8 mb-3" />
                <h3 className="text-xl font-bold mb-2">Safety Planning</h3>
                <p className="text-blue-100 text-sm">Create your personal safety plan</p>
              </button>
            </div>
          </div>
        )}

        {/* Helplines Section */}
        {currentSection === 'helplines' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.helplineTitle}</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {helplines.map((helpline, idx) => (
                  <div key={idx} className="border border-purple-200 rounded-xl p-5 hover:shadow-md transition-all">
                    <div className="flex items-start gap-3">
                      <div className="bg-purple-100 rounded-lg p-3">
                        <helpline.icon className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 mb-1">{helpline.name}</h3>
                        <a
                          href={`tel:${helpline.number}`}
                          className="text-2xl font-bold text-purple-600 hover:text-purple-700 block mb-2"
                        >
                          {helpline.number}
                        </a>
                        <p className="text-sm text-gray-600">Available: {helpline.available}</p>
                        <button className="mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium transition-all">
                          Call Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Resources Section */}
        {currentSection === 'resources' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.resourceTitle}</h2>
              <div className="space-y-4">
                {resources.map((resource, idx) => (
                  <div key={idx} className="border border-purple-200 rounded-xl p-5 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-lg mb-2">{resource.name}</h3>
                        <div className="flex flex-wrap gap-3 text-sm">
                          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                            {resource.location}
                          </span>
                          <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full">
                            {resource.type}
                          </span>
                        </div>
                        <p className="text-gray-600 mt-3">Contact: {resource.contact}</p>
                      </div>
                      <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap">
                        Get Help
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Safety Plan Section */}
        {currentSection === 'safety' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.safetyTitle}</h2>
              <div className="space-y-4">
                <div className="border border-blue-200 rounded-xl p-5 bg-blue-50">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    1. Identify Safe Spaces
                  </h3>
                  <p className="text-gray-700">Know where you can go if you feel unsafe - a friend's house, relative's home, or public place.</p>
                  <textarea
                    className="w-full mt-3 p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Write down safe places you can go..."
                    rows="2"
                  />
                </div>

                <div className="border border-green-200 rounded-xl p-5 bg-green-50">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-600" />
                    2. Trusted Contacts
                  </h3>
                  <p className="text-gray-700">List people you can reach out to in an emergency.</p>
                  <textarea
                    className="w-full mt-3 p-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Names and contact numbers of trusted people..."
                    rows="2"
                  />
                </div>

                <div className="border border-purple-200 rounded-xl p-5 bg-purple-50">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-purple-600" />
                    3. Important Documents
                  </h3>
                  <p className="text-gray-700">Keep copies of ID, medical records, and important papers in a safe place.</p>
                  <div className="mt-3 space-y-2">
                    {['Birth Certificate', 'ID Card', 'Medical Records', 'Important Contacts'].map((doc) => (
                      <label key={doc} className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 text-purple-600 rounded" />
                        <span className="text-gray-700">{doc}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border border-pink-200 rounded-xl p-5 bg-pink-50">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-pink-600" />
                    4. Self-Care Plan
                  </h3>
                  <p className="text-gray-700">Activities that help you feel calm and safe.</p>
                  <textarea
                    className="w-full mt-3 p-3 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Things that make you feel better (music, drawing, talking to a friend)..."
                    rows="2"
                  />
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Privacy Note:</strong> Your safety plan is private and stays on your device. We don't store any information you enter here.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Stories Section */}
        {currentSection === 'stories' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.storiesTitle}</h2>
              
              <div className="space-y-4">
                <div className="border-l-4 border-purple-500 bg-purple-50 p-5 rounded-r-xl">
                  <p className="text-gray-700 italic mb-3">
                    "I was scared to speak up for so long. Finding this helpline gave me the courage to tell someone. Now I'm getting the help I need. You can do it too."
                  </p>
                  <p className="text-sm text-purple-700 font-medium">— Anonymous, Age 16</p>
                </div>

                <div className="border-l-4 border-pink-500 bg-pink-50 p-5 rounded-r-xl">
                  <p className="text-gray-700 italic mb-3">
                    "I thought no one would believe me. But when I called the helpline, they listened without judgment. They helped me find a safe place and now I'm healing."
                  </p>
                  <p className="text-sm text-pink-700 font-medium">— Anonymous, Age 14</p>
                </div>

                <div className="border-l-4 border-blue-500 bg-blue-50 p-5 rounded-r-xl">
                  <p className="text-gray-700 italic mb-3">
                    "Speaking up was the hardest thing I've ever done. But it was also the moment I took back my voice. You deserve to be heard and protected."
                  </p>
                  <p className="text-sm text-blue-700 font-medium">— Anonymous, Age 17</p>
                </div>
              </div>

              <div className="mt-6 p-5 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl">
                <h3 className="font-bold text-gray-800 mb-2">Your Voice Matters</h3>
                <p className="text-gray-700">
                  Every story of courage inspires others. If you've found help and want to share your story anonymously to help others, reach out to the helplines above.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-purple-100 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Kaho is committed to providing safe, confidential support for young people.
            </p>
            <p className="text-sm text-gray-500">
              If you're experiencing a mental health crisis, please contact emergency services or a crisis helpline immediately.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">Privacy Policy</button>
              <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">Terms of Use</button>
              <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">Contact Us</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}