import { createI18n } from 'vue-i18n'

type MessageSchema = {
  nav: {
    home: string
    pricing: string
    docs: string
    login: string
    register: string
    editor: string
  }
  auth: {
    login: string
    register: string
    forgotPassword: string
    resetPassword: string
  }
  editor: {
    menu: {
      file: string
      library: string
      edit: string
      view: string
      exit: string
    }
    tools: {
      select: string
      rectangle: string
      circle: string
      ellipse: string
      line: string
      path: string
      polygon: string
      freehand: string
      transform: string
      rotate: string
      undo: string
      redo: string
    }
    properties: {
      title: string
      fill: string
      stroke: string
      strokeWidth: string
      opacity: string
    }
    library: {
      selectLibrary: string
      noLibrarySelected: string
      basicShapes: string
      uiElements: string
      status: {
        published: string
        draft: string
        development: string
      }
    }
  }
}

const messages = {
  ru: {
    nav: {
      home: 'Главная',
      pricing: 'Цены',
      docs: 'Документация',
      login: 'Войти',
      register: 'Регистрация',
      editor: 'Редактор',
    },
    auth: {
      login: 'Вход в систему',
      register: 'Регистрация',
      password: 'Пароль',
      forgotPassword: 'Забыли пароль?',
      resetPassword: 'Сброс пароля',
      confirmPassword: 'Подтвердите пароль',
      email: 'Электронная почта',
      loading: 'Загрузка...',
    },
    editor: {
      menu: {
        file: 'Файл',
        library: 'Библиотека',
        edit: 'Правка',
        view: 'Вид',
        exit: 'Выход',
      },
      library: {
        selectLibrary: 'Выбор библиотеки',
        noLibrarySelected: 'Выберите библиотеку',
        basicShapes: 'Базовые фигуры',
        uiElements: 'UI элементы',
        status: {
          published: 'Опубликовано',
          draft: 'Черновик',
          development: 'В разработке',
        },
      },
      tools: {
        select: 'Выбрать',
        rectangle: 'Прямоугольник',
        circle: 'Круг',
        ellipse: 'Эллипс',
        line: 'Линия',
        path: 'Путь',
        polygon: 'Многоугольник',
        freehand: 'От руки',
        transform: 'Трансформация',
        rotate: 'Поворот',
        undo: 'Отменить',
        redo: 'Повторить',
      },
      properties: {
        title: 'Свойства',
        fill: 'Заливка',
        stroke: 'Обводка',
        strokeWidth: 'Толщина линии',
        opacity: 'Прозрачность',
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      pricing: 'Pricing',
      docs: 'Documentation',
      login: 'Login',
      register: 'Register',
      editor: 'Editor',
    },
    auth: {
      login: 'Sign In',
      register: 'Sign Up',
      password: 'Password',
      forgotPassword: 'Forgot Password?',
      resetPassword: 'Reset Password',
      confirmPassword: 'Confirm Password',
      email: 'Email',
      loading: 'Loading...',
    },
    editor: {
      menu: {
        file: 'File',
        library: 'Library',
        edit: 'Edit',
        view: 'View',
        exit: 'Exit',
      },
      library: {
        selectLibrary: 'Select Library',
        noLibrarySelected: 'Select a library',
        basicShapes: 'Basic Shapes',
        uiElements: 'UI Elements',
        status: {
          published: 'Published',
          draft: 'Draft',
          development: 'In Development',
        },
      },
      tools: {
        select: 'Select',
        rectangle: 'Rectangle',
        circle: 'Circle',
        ellipse: 'Ellipse',
        line: 'Line',
        path: 'Path',
        polygon: 'Polygon',
        freehand: 'Freehand',
        transform: 'Transform',
        rotate: 'Rotate',
        undo: 'Undo',
        redo: 'Redo',
      },
      properties: {
        title: 'Properties',
        fill: 'Fill',
        stroke: 'Stroke',
        strokeWidth: 'Stroke Width',
        opacity: 'Opacity',
      },
    },
  },
} as const

// Определение языка браузера
const getBrowserLocale = (): 'en' | 'ru' => {
  const navigatorLocale =
    navigator.languages !== undefined ? navigator.languages[0] : navigator.language

  if (!navigatorLocale) {
    return 'en'
  }

  const locale = navigatorLocale.trim().split(/-|_/)[0]
  if (['en', 'ru'].includes(locale)) {
    return locale as 'en' | 'ru'
  }

  return 'en'
}

export const i18n = createI18n<[MessageSchema], 'en' | 'ru'>({
  legacy: false,
  locale: getBrowserLocale(),
  fallbackLocale: 'en',
  messages,
})
