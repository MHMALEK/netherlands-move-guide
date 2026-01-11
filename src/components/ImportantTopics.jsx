import { useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function ImportantTopics() {
  const { language } = useLocale()
  const t = useTranslations(language)
  // For now, keep Persian as default category since content is in Persian
  // In the future, this could be fetched from Sanity based on locale
  const [activeCategory, setActiveCategory] = useState('بیمه')

  const categories = {
    بیمه: [
      {
        id: 1,
        title: 'بیمه درمانی پایه (Basisverzekering)',
        description: 'بیمه درمانی پایه در هلند اجباری است و باید ظرف ۴ ماه پس از ورود دریافت شود.',
        details: [
          'بیمه درمانی پایه شامل خدمات پزشکی ضروری است',
          'می‌توانید از بین شرکت‌های بیمه مختلف انتخاب کنید',
          'هزینه بیمه پایه حدود ۱۰۰-۱۵۰ یورو در ماه است',
          'برای کودکان زیر ۱۸ سال رایگان است'
        ],
        links: [
          { title: 'مقایسه بیمه‌ها', url: 'https://www.independer.nl' },
          { title: 'راهنمای بیمه', url: 'https://www.zorgverzekering.nl' }
        ],
        completed: false
      },
      {
        id: 2,
        title: 'بیمه تکمیلی (Aanvullendeverzekering)',
        description: 'بیمه تکمیلی برای خدمات اضافی مانند دندانپزشکی و فیزیوتراپی.',
        details: [
          'اختیاری است اما برای برخی خدمات مفید است',
          'هزینه آن بسته به نوع پوشش متفاوت است',
          'می‌توانید آن را از همان شرکت بیمه پایه دریافت کنید'
        ],
        links: [
          { title: 'انواع بیمه تکمیلی', url: 'https://www.independer.nl' }
        ],
        completed: false
      },
      {
        id: 3,
        title: 'بیمه مسکن (Inboedelverzekering)',
        description: 'بیمه محتویات خانه برای محافظت از وسایل شخصی.',
        details: [
          'برای محافظت از وسایل در برابر سرقت و خسارت',
          'هزینه آن معمولاً ۱۰-۳۰ یورو در ماه است',
          'بسیاری از صاحبخانه‌ها آن را الزامی می‌کنند'
        ],
        links: [
          { title: 'مقایسه بیمه مسکن', url: 'https://www.independer.nl' }
        ],
        completed: false
      },
      {
        id: 4,
        title: 'بیمه مسئولیت (Aansprakelijkheidsverzekering)',
        description: 'بیمه مسئولیت برای پوشش خسارات ناشی از حوادث.',
        details: [
          'برای محافظت در برابر ادعاهای خسارت',
          'هزینه آن معمولاً ۵-۱۵ یورو در ماه است',
          'بسیار توصیه می‌شود'
        ],
        links: [],
        completed: false
      }
    ],
    کار: [
      {
        id: 1,
        title: 'دریافت شماره BSN',
        description: 'اولین قدم برای کار در هلند دریافت شماره BSN است.',
        details: [
          'BSN برای استخدام و پرداخت مالیات ضروری است',
          'باید ظرف ۵ روز پس از ورود در شهرداری ثبت‌نام کنید',
          'برای دریافت BSN به پاسپورت و آدرس نیاز دارید'
        ],
        links: [
          { title: 'راهنمای BSN', url: 'https://www.government.nl' }
        ],
        completed: false
      },
      {
        id: 2,
        title: 'افتتاح حساب بانکی',
        description: 'برای دریافت حقوق به حساب بانکی هلندی نیاز دارید.',
        details: [
          'اکثر کارفرمایان فقط به حساب هلندی پرداخت می‌کنند',
          'برای افتتاح حساب به BSN و اثبات آدرس نیاز دارید',
          'بانک‌های معروف: ING، ABN AMRO، Rabobank'
        ],
        links: [
          { title: 'ING Bank', url: 'https://www.ing.nl' },
          { title: 'ABN AMRO', url: 'https://www.abnamro.nl' }
        ],
        completed: false
      },
      {
        id: 3,
        title: 'جستجوی کار',
        description: 'پلتفرم‌های مختلف برای جستجوی شغل در هلند.',
        details: [
          'LinkedIn برای مشاغل حرفه‌ای',
          'Indeed و Monster برای مشاغل عمومی',
          'سایت‌های تخصصی هر صنعت',
          'شبکه‌سازی با افراد در صنعت شما'
        ],
        links: [
          { title: 'LinkedIn', url: 'https://www.linkedin.com' },
          { title: 'Indeed', url: 'https://www.indeed.nl' }
        ],
        completed: false
      },
      {
        id: 4,
        title: 'مجوز کار (Work Permit)',
        description: 'اگر از خارج اتحادیه اروپا هستید ممکن است به مجوز کار نیاز داشته باشید.',
        details: [
          'شهروندان EU/EEA نیاز به مجوز ندارند',
          'کارفرما باید برای شما درخواست دهد',
          'پردازش معمولاً ۲-۳ ماه طول می‌کشد'
        ],
        links: [
          { title: 'راهنمای مجوز کار', url: 'https://ind.nl' }
        ],
        completed: false
      },
      {
        id: 5,
        title: 'قرارداد کار',
        description: 'درک قرارداد کار و حقوق کارگری در هلند.',
        details: [
          'قرارداد باید به زبان هلندی یا انگلیسی باشد',
          'حقوق حداقل دستمزد باید رعایت شود',
          'حقوق تعطیلات و مرخصی استعلاجی',
          'دوره آزمایشی معمولاً ۱-۲ ماه است'
        ],
        links: [
          { title: 'راهنمای حقوق کارگری', url: 'https://www.government.nl' }
        ],
        completed: false
      }
    ],
    IND: [
      {
        id: 1,
        title: 'ثبت‌نام در IND',
        description: 'ثبت‌نام اولیه در اداره مهاجرت هلند.',
        details: [
          'برای شهروندان غیر EU/EEA الزامی است',
          'باید قبل از ورود یا بلافاصله پس از ورود انجام شود',
          'به پاسپورت، ویزا و مدارک دیگر نیاز دارید'
        ],
        links: [
          { title: 'وب‌سایت IND', url: 'https://ind.nl' },
          { title: 'ثبت‌نام آنلاین', url: 'https://ind.nl/en' }
        ],
        completed: false
      },
      {
        id: 2,
        title: 'درخواست مجوز اقامت',
        description: 'درخواست مجوز اقامت موقت یا دائم.',
        details: [
          'نوع مجوز بسته به هدف اقامت متفاوت است',
          'برای کار، تحصیل، یا پیوستن به خانواده',
          'پردازش معمولاً ۳-۶ ماه طول می‌کشد',
          'هزینه درخواست حدود ۲۰۰-۳۰۰ یورو است'
        ],
        links: [
          { title: 'انواع مجوز اقامت', url: 'https://ind.nl/en' },
          { title: 'درخواست آنلاین', url: 'https://ind.nl/en' }
        ],
        completed: false
      },
      {
        id: 3,
        title: 'تمدید مجوز اقامت',
        description: 'تمدید مجوز اقامت قبل از انقضا.',
        details: [
          'باید ۳ ماه قبل از انقضا درخواست دهید',
          'به مدارک به‌روز نیاز دارید',
          'شرایط اقامت باید همچنان برقرار باشد'
        ],
        links: [
          { title: 'راهنمای تمدید', url: 'https://ind.nl/en' }
        ],
        completed: false
      },
      {
        id: 4,
        title: 'درخواست تابعیت',
        description: 'درخواست تابعیت هلندی پس از ۵ سال اقامت.',
        details: [
          'نیاز به ۵ سال اقامت قانونی',
          'باید آزمون زبان و فرهنگ هلندی را بگذرانید',
          'هزینه درخواست حدود ۸۰۰-۱۰۰۰ یورو است',
          'پردازش ۱۲-۱۸ ماه طول می‌کشد'
        ],
        links: [
          { title: 'راهنمای تابعیت', url: 'https://ind.nl/en' },
          { title: 'آزمون زبان', url: 'https://www.naarnederland.nl' }
        ],
        completed: false
      }
    ],
    ویزا: [
      {
        id: 1,
        title: 'ویزای شینگن',
        description: 'ویزای کوتاه‌مدت برای سفر به هلند و سایر کشورهای شینگن.',
        details: [
          'برای اقامت تا ۹۰ روز در ۱۸۰ روز',
          'برای توریسم، بازدید یا تجارت',
          'درخواست از طریق سفارت یا کنسولگری',
          'پردازش معمولاً ۱۵-۳۰ روز'
        ],
        links: [
          { title: 'راهنمای ویزای شینگن', url: 'https://ind.nl/en' }
        ],
        completed: false
      },
      {
        id: 2,
        title: 'ویزای کار (GVVA)',
        description: 'ویزای کار و اقامت برای کارگران ماهر.',
        details: [
          'برای کارگران ماهر و متخصصان',
          'کارفرما باید درخواست دهد',
          'نیاز به قرارداد کار معتبر',
          'پردازش ۲-۳ ماه'
        ],
        links: [
          { title: 'راهنمای ویزای کار', url: 'https://ind.nl/en' }
        ],
        completed: false
      },
      {
        id: 3,
        title: 'ویزای تحصیلی',
        description: 'ویزای تحصیل برای دانشجویان بین‌المللی.',
        details: [
          'برای دوره‌های تحصیلی بیش از ۹۰ روز',
          'نیاز به پذیرش از دانشگاه معتبر',
          'اثبات تمکن مالی',
          'بیمه درمانی الزامی است'
        ],
        links: [
          { title: 'راهنمای ویزای تحصیلی', url: 'https://ind.nl/en' }
        ],
        completed: false
      },
      {
        id: 4,
        title: 'ویزای استارتاپ',
        description: 'ویزای کارآفرینی برای راه‌اندازی کسب‌وکار.',
        details: [
          'برای کارآفرینان و نوآوران',
          'نیاز به طرح کسب‌وکار',
          'حمایت از یک مرکز راهنمایی معتبر',
          'پردازش ۳-۶ ماه'
        ],
        links: [
          { title: 'راهنمای ویزای استارتاپ', url: 'https://ind.nl/en' }
        ],
        completed: false
      }
    ],
    'دعوت خانواده': [
      {
        id: 1,
        title: 'دعوت همسر',
        description: 'درخواست ویزای پیوستن به همسر در هلند.',
        details: [
          'همسر باید در هلند اقامت قانونی داشته باشد',
          'اثبات ازدواج معتبر',
          'اثبات تمکن مالی',
          'آزمون زبان پایه برای همسر دعوت‌شده'
        ],
        links: [
          { title: 'راهنمای دعوت همسر', url: 'https://ind.nl/en' }
        ],
        completed: false
      },
      {
        id: 2,
        title: 'دعوت فرزندان',
        description: 'درخواست ویزای پیوستن فرزندان به والدین.',
        details: [
          'برای فرزندان زیر ۱۸ سال',
          'والدین باید اقامت قانونی داشته باشند',
          'اثبات تمکن مالی',
          'برای فرزندان بالای ۱۸ سال شرایط سخت‌تر است'
        ],
        links: [
          { title: 'راهنمای دعوت فرزندان', url: 'https://ind.nl/en' }
        ],
        completed: false
      },
      {
        id: 3,
        title: 'دعوت والدین',
        description: 'درخواست ویزای پیوستن والدین به فرزند.',
        details: [
          'شرایط بسیار محدود و سخت',
          'فرزند باید اقامت دائم داشته باشد',
          'اثبات نیاز والدین به مراقبت',
          'پردازش طولانی و پیچیده'
        ],
        links: [
          { title: 'راهنمای دعوت والدین', url: 'https://ind.nl/en' }
        ],
        completed: false
      },
      {
        id: 4,
        title: 'آزمون زبان و ادغام',
        description: 'الزامات زبان و ادغام برای اعضای خانواده.',
        details: [
          'آزمون زبان پایه (A1) قبل از ورود',
          'برنامه ادغام پس از ورود',
          'آزمون‌های زبان و فرهنگ هلندی',
          'باید ظرف ۳ سال تکمیل شود'
        ],
        links: [
          { title: 'آزمون زبان', url: 'https://www.naarnederland.nl' },
          { title: 'برنامه ادغام', url: 'https://www.government.nl' }
        ],
        completed: false
      }
    ]
  }

  const [expandedItems, setExpandedItems] = useState({})

  const toggleExpand = (category, itemId) => {
    const key = `${category}-${itemId}`
    setExpandedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const currentItems = categories[activeCategory] || []

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('importantTopics')}</h2>
      
      {/* Category Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex flex-wrap gap-2">
          {Object.keys(categories).map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-t-lg font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-blue-600 text-white border-b-2 border-blue-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
              <span className="mr-2 text-sm opacity-75">
                ({categories[category].length})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Items List */}
      <div className="space-y-4">
        {currentItems.map(item => {
          const itemKey = `${activeCategory}-${item.id}`
          const isExpanded = expandedItems[itemKey]
          
          return (
            <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 mb-3">
                      {item.description}
                    </p>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-3 animate-fadeIn">
                    {/* Details List */}
                    {item.details && item.details.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">
                          {t('details')}
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-gray-700 mr-4">
                          {item.details.map((detail, index) => (
                            <li key={index} className="text-sm">{detail}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Links */}
                    {item.links && item.links.length > 0 && (
                      <div className="border-t pt-3 mt-3">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">
                          {t('usefulLinks')}
                        </h4>
                        <ul className="space-y-2">
                          {item.links.map((link, linkIndex) => (
                            <li key={linkIndex}>
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-800 underline flex items-center text-sm"
                              >
                                {link.title}
                                <svg 
                                  className="w-4 h-4 ml-2" 
                                  fill="none" 
                                  stroke="currentColor" 
                                  viewBox="0 0 24 24"
                                >
                                  <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth={2} 
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                                  />
                                </svg>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={() => toggleExpand(activeCategory, item.id)}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center mt-3"
                >
                  {isExpanded ? (
                    <>
                      <span>{t('readLess')}</span>
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </>
                  ) : (
                    <>
                      <span>{t('readMore')}</span>
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ImportantTopics

