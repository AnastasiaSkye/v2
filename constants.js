const SHORT_DELAY = 200;
const LONG_DELAY = 500;
const LOADING_TEXT = [
    'This page couldn’t load',
    'Нет связи с игровым миром',
    'Соединение игровым сервером',
    'Соединение игровым миром',
];
const POKEMON_SLOTS = 6;
const MAX_PAIRS = 3;

const LETTERS = ['A', 'B', 'C'];
const GENES = ['H', 'A', 'D', 'SA', 'SD', 'S'];

const FALSE_ATTACK = 'Щадящий удар';
const TOXIC_ATTACK = 'Отравление';
const HYPNOSIS_ATTACK = 'Гипноз';
const HEAL_ATTACKS = ['Желание', 'Фотосинтез'];

const Actions = {
    HEADBUTT: 'Удар головой',
    DIG: 'Подкоп',
    CUT: 'Разрезать',
}

const BattleButtons = {
    CATCH: 'Поймать',
    INVENTORY: 'Инвентарь',
    REPLACE: 'Сменить',
    RUN_AWAY: 'Бежать',
    CONTINUE: 'Продолжить',
    TO_ATTACKS: 'К приёмам',
};

const Status = {
    CONFUSED: 'Спутан',
    WRAP: 'Wrap',
    BIND: 'Bind',
    SLEEP: 'Z-z-z-z-z...',
    POISON: 'Сильное отравление'
}

const PokemonInfoMenu = {
    MAKE_MAIN: 'Сделать главным',
    RENAME: 'Переименовать',
    THROW_AWAY: 'Отпустить',
    BREEDING: 'Разведение'
};

const Sex = {
    BOY: 'Самец',
    GIRL: 'Самка',
    GENDERLESS: 'Бесполый',
};

const RARE_GIRLS_POKEMON_LIST = ['Абра'];
const RARE_BOYS_POKEMON_LIST = ['Клефейри', 'Вульпикс', 'Ченси', 'Флабебе'];

const RARE_POKEMON_LIST = ['Ротом', 'Хонэдж', 'Ларвитар'];
const STARTER_POKEMON_LIST = [
    'Бульбазавр', 'Чикорита', 'Трико', 'Тортвиг', 'Снайви', 'Чеспин', 'Роулет', 'Груки', 'Спригатито',
    'Чармандер', 'Синдаквил', 'Торчик', 'Чимчар', 'Тепиг', 'Феннекин', 'Литтен', 'Скорбанни', 'Фуекоко',
    'Сквиртл', 'Тотодайл', 'Мадкип', 'Пиплап', 'Ошавот', 'Фроки', 'Попплио', 'Соббл', 'Кваксли'
];
const QUEST_POKEMON_LIST = [];
const ESCAPED_POKEMON_LIST = [
    'Никит', 'Дарумака', 'Мариани', 'Магби', 'Тирант', 'Крэнидос', 'Хондаур',
    'Дрилбур', 'Кастформ', 'Арктозолт', 'Брамблин', 'Капсакид'
];

const FALSE_ATTACK_IMMUNE_POKEMON_LIST = ['Гастли', 'Хонтер', 'Генгар', 'Мисдривус', 'Шединдзя', 'Саблай', 'Шаппет', 'Банет', 'Даскулл', 'Дасклопс', 'Дрифлун', 'Дрифблим', 'Мисмагиус', 'Спиритомб', 'Даскнуар', 'Фросласс', 'Ротом', 'Гиратина', 'Ямаск', 'Кофагригус', 'Фриллиш', 'Джеллицент', 'Литвик', 'Лампет', 'Шандельюр', 'Голетт', 'Голурк', 'Хонэдж', 'Даблейд', 'Эджислэш', 'Фантамп', 'Тревенант', 'Пампкабу', 'Гургейст', 'Хупа', 'Десидуай', 'Сандигаст', 'Палоссанд', 'Мимикью', 'Дельмайз', 'Лунала', 'Машадоу', 'Блацефалон', 'Синисти', 'Полтигейст', 'Курсола', 'Рунеригус', 'Дрипи', 'Драклоак', 'Драгапульт', 'Спектриер', 'Баскулиджен', 'Скеледирдж', 'Серуледж', 'Брамблин', 'Брамблгаст', 'Гривард', 'Хаундстоун', 'Аннигилап', 'Порхающая Грива', 'Гиммигул', 'Голденго', 'Полчагейст', 'Синистча', 'Печарант'];
const TOXIC_ATTACK_IMMUNE_POKEMON_LIST = ['Оддиш', 'Мисдривус'];

const IS_FAIR = false;
const FAIR_LOCATION = 'Ярмарочная площадка';
const FAIR_POKEMON_LIST = [
    'Зигзагун', 'Тэйллоу', 'Гравелер', 'Чатот' , 'Манки', 'Сурскит',
    'Шинкс', 'Люксио', 'Гастродон', 'Венонат', 'Волторб', 'Барбоч', 'Мэджикарп',
    'Скитти', 'Бидрилл',
    'Анноун',
];

const POKEMON_CENTER_NAMES = ['Покецентр'];

const SKITTY = {
    name: 'Скитти',
    number: '300',
    attack: 'Двойная пощёчина',
    maxLvl: 15,
}

const BEEDRILL = {
    name: 'Бидрилл',
    number: '015',
    attack: 'Двойное жало',
}

const SHOOTING_RANGE = {
    name: 'Тир',
    lvl: 36
}

const EVOLVED_POKEMON_NAME = {
    'Пичу': 'Пикачу',
    'Клеффа': 'Клефэйри',
    'Игглибафф': 'Джигглипафф',
    'Тогепи': 'Тогэтик',
    'Азурилл': 'Мэрилл',
    'Бадью': 'Розалия',
    'Бунэари': 'Лопанни',
    'Чинглинг': 'Чимечо',
    'Маншлакc': 'Снорлакс',
    'Риолу': 'Лукарио',
    'Вуубат': 'Сваубат',
    'Сваблу': 'Ливанни',
    'Шинкс': 'Люксио' // Для ярмарки
};

const TYPES = {
    '#848383': 'Нормальный',
    '#E5633F': 'Огненный',
    '#339DDF': 'Водный',
    '#E2BE2A': 'Электрический',
    '#49983A': 'Травяной',
    '#4CCBC8': 'Ледяной',
    '#E39423': 'Боевой',
    '#9556CB': 'Ядовитый',
    '#A6753B': 'Земляной',
    '#77AFD4': 'Летающий',
    '#EA708A': 'Психический',
    '#A2A329': 'Насекомый',
    '#AFA781': 'Каменный',
    '#6C456E': 'Призрачный',
    '#5871BD': 'Драконий',
    '#6EB0C7': 'Стальной',
    '#4E4646': 'Тёмный',
    '#E28EE3': 'Волшебный',
}

const KANTO = [
    {
        'id': 1,
        'name': 'Алабастия',
        'connections': [
            {
                'label': 'Дом',
                'targetId': 2
            },
            {
                'label': 'Лаборатория профессора Оука',
                'targetId': 3
            },
            {
                'label': 'Маршрут 1',
                'targetId': 4
            },
            {
                'label': 'Покецентр',
                'targetId': 5
            },
            {
                'label': 'Покемаркет',
                'targetId': 6
            }
        ]
    },
    {
        'id': 2,
        'name': 'Дом',
        'connections': [
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 3,
        'name': 'Лаборатория профессора Оука',
        'connections': [
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 4,
        'name': 'Маршрут 1',
        'connections': [
            {
                'label': 'Алабастия',
                'targetId': 1
            },
            {
                'label': 'Виридиан',
                'targetId': 7
            }
        ]
    },
    {
        'id': 5,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 6,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Алабастия',
                'targetId': 1
            }
        ]
    },
    {
        'id': 7,
        'name': 'Виридиан',
        'connections': [
            {
                'label': 'Маршрут 1',
                'targetId': 4
            },
            {
                'label': 'Академия',
                'targetId': 8
            },
            {
                'label': 'Маршрут 22',
                'targetId': 9
            },
            {
                'label': 'Маршрут 2 · Юг',
                'targetId': 10
            },
            {
                'label': 'Виридиан · Северо-запад',
                'targetId': 11
            },
            {
                'label': 'Покецентр',
                'targetId': 12
            },
            {
                'label': 'Покемаркет',
                'targetId': 13
            },
            {
                'label': 'Стадион',
                'targetId': 7
            }
        ]
    },
    {
        'id': 8,
        'name': 'Академия',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 7
            }
        ]
    },
    {
        'id': 9,
        'name': 'Маршрут 22',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 7
            },
            {
                'label': 'Пропускной пункт',
                'targetId': 14
            }
        ]
    },
    {
        'id': 10,
        'name': 'Маршрут 2 · Юг',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 7
            },
            {
                'label': 'Лесная низина',
                'targetId': 15
            },
            {
                'label': 'Маршрут 2 · Восток',
                'targetId': 16
            },
            {
                'label': 'Лес Виридиана',
                'targetId': 17
            }
        ]
    },
    {
        'id': 11,
        'name': 'Виридиан · Северо-запад',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 7
            }
        ]
    },
    {
        'id': 12,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 7
            }
        ]
    },
    {
        'id': 13,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Виридиан',
                'targetId': 7
            }
        ]
    },
    {
        'id': 14,
        'name': 'Пропускной пункт',
        'connections': [
            {
                'label': 'Дорога Победы',
                'targetId': 99
            },
            {
                'label': 'Маршрут 22',
                'targetId': 9
            },
            {
                'label': 'Маршрут 26',
                'targetId': 130
            },
            {
                'label': 'Маршрут 28',
                'targetId': null
            }
        ]
    },
    {
        'id': 15,
        'name': 'Лесная низина',
        'connections': [
            {
                'label': 'Маршрут 2 · Юг',
                'targetId': 10
            },
            {
                'label': 'Заросли',
                'targetId': 18
            },
            {
                'label': 'Благоуханные деревья',
                'targetId': 19
            },
            {
                'label': 'Лес Виридиана',
                'targetId': 17
            }
        ]
    },
    {
        'id': 16,
        'name': 'Маршрут 2 · Восток',
        'connections': [
            {
                'label': 'Маршрут 2 · Юг',
                'targetId': 10
            },
            {
                'label': 'Маршрут 2 · Север',
                'targetId': 20
            },
            {
                'label': 'Просека',
                'targetId': 24
            },
            {
                'label': 'Пещера Диглеттов · Вход 2',
                'targetId': 25
            }
        ]
    },
    {
        'id': 17,
        'name': 'Лес Виридиана',
        'connections': [
            {
                'label': 'Лесная низина',
                'targetId': 15
            },
            {
                'label': 'Маршрут 2 · Юг',
                'targetId': 10
            }
        ]
    },
    {
        'id': 18,
        'name': 'Заросли',
        'connections': [
            {
                'label': 'Лесная низина',
                'targetId': 15
            },
            {
                'label': 'Лабиринт Виридиана',
                'targetId': 26
            }
        ]
    },
    {
        'id': 19,
        'name': 'Благоуханные деревья',
        'connections': [
            {
                'label': 'Лесная низина',
                'targetId': 15
            },
            {
                'label': 'Светлая поляна',
                'targetId': 23
            }
        ]
    },
    {
        'id': 20,
        'name': 'Маршрут 2 · Север',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 21
            },
            {
                'label': 'Лесная тропа',
                'targetId': 22
            },
            {
                'label': 'Маршрут 2 · Восток',
                'targetId': 16
            },
            {
                'label': 'Пост у леса',
                'targetId': 27
            }
        ]
    },
    {
        'id': 21,
        'name': 'Пьютер',
        'connections': [
            {
                'label': 'Маршрут 2 · Север',
                'targetId': 20
            },
            {
                'label': 'Маршрут 3',
                'targetId': 28
            },
            {
                'label': 'Музей истории',
                'targetId': 29
            },
            {
                'label': 'Полицейский участок',
                'targetId': 30
            },
            {
                'label': 'Покецентр',
                'targetId': 31
            },
            {
                'label': 'Покемаркет',
                'targetId': 32
            },
            {
                'label': 'Стадион',
                'targetId': 33
            },
            {
                'label': 'Клиника покемонов',
                'targetId': null
            }
        ]
    },
    {
        'id': 22,
        'name': 'Лесная тропа',
        'connections': [
            {
                'label': 'Светлая поляна',
                'targetId': 23
            }
        ]
    },
    {
        'id': 23,
        'name': 'Светлая поляна',
        'connections': [
            {
                'label': 'Благоуханные деревья',
                'targetId': 19
            },
            {
                'label': 'Лесная тропа',
                'targetId': 22
            },
            {
                'label': 'Маршрут 2 · Север',
                'targetId': 20
            }
        ]
    },
    {
        'id': 24,
        'name': 'Просека',
        'connections': [
            {
                'label': 'Маршрут 2 · Восток',
                'targetId': 16
            }
        ]
    },
    {
        'id': 25,
        'name': 'Пещера Диглеттов · Вход 2',
        'connections': [
            {
                'label': 'Маршрут 2 · Восток',
                'targetId': 16
            },
            {
                'label': 'Пещера Диглеттов',
                'targetId': 34
            }
        ]
    },
    {
        'id': 26,
        'name': 'Лабиринт Виридиана',
        'connections': [
            {
                'label': 'Заросли',
                'targetId': 18
            },
            {
                'label': 'Тропа в чащу',
                'targetId': 59
            }
        ]
    },
    {
        'id': 27,
        'name': 'Пост у леса',
        'connections': [
            {
                'label': 'Маршрут 2 · Север',
                'targetId': 20
            }
        ]
    },
    {
        'id': 28,
        'name': 'Маршрут 3',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 21
            },
            {
                'label': 'Подземный лаз',
                'targetId': 42
            },
            {
                'label': 'Покецентр',
                'targetId': 60
            },
            {
                'label': 'Лунная гора',
                'targetId': 61
            }
        ]
    },
    {
        'id': 29,
        'name': 'Музей истории',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 21
            }
        ]
    },
    {
        'id': 30,
        'name': 'Полицейский участок',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 21
            }
        ]
    },
    {
        'id': 31,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 21
            }
        ]
    },
    {
        'id': 32,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 21
            }
        ]
    },
    {
        'id': 33,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Пьютер',
                'targetId': 21
            }
        ]
    },
    {
        'id': 34,
        'name': 'Пещера Диглеттов',
        'connections': [
            {
                'label': 'Пещера Диглеттов · Вход 1',
                'targetId': 35
            },
            {
                'label': 'Пещера Диглеттов · Вход 2',
                'targetId': 25
            }
        ]
    },
    {
        'id': 35,
        'name': 'Пещера Диглеттов · Вход 1',
        'connections': [
            {
                'label': 'Маршрут 11',
                'targetId': 36
            },
            {
                'label': 'Пещера Диглеттов',
                'targetId': 34
            }
        ]
    },
    {
        'id': 36,
        'name': 'Маршрут 11',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 37
            },
            {
                'label': 'Пост',
                'targetId': 58
            },
            {
                'label': 'Пещера Диглеттов · Вход 1',
                'targetId': 35
            }
        ]
    },
    {
        'id': 37,
        'name': 'Вермилион',
        'connections': [
            {
                'label': 'Маршрут 6',
                'targetId': 38
            },
            {
                'label': 'Покецентр',
                'targetId': 50
            },
            {
                'label': 'Покемаркет',
                'targetId': 51
            },
            {
                'label': 'Клуб покемонов',
                'targetId': 52
            },
            {
                'label': 'Дом рыбака',
                'targetId': 53
            },
            {
                'label': 'Дом Сэмюэла',
                'targetId': 54
            },
            {
                'label': 'Дом обменщицы',
                'targetId': 55
            },
            {
                'label': 'Стадион',
                'targetId': 56
            },
            {
                'label': 'Вермилион · Порт',
                'targetId': 57
            },
            {
                'label': 'Маршрут 11',
                'targetId': 36
            }
        ]
    },
    {
        'id': 38,
        'name': 'Маршрут 6',
        'connections': [
            {
                'label': 'Подземный переход',
                'targetId': 39
            },
            {
                'label': 'Саффрон',
                'targetId': 101
            },
            {
                'label': 'Вермилион',
                'targetId': 37
            }
        ]
    },
    {
        'id': 39,
        'name': 'Подземный переход',
        'connections': [
            {
                'label': 'Маршрут 5',
                'targetId': 40
            },
            {
                'label': 'Маршрут 6',
                'targetId': 38
            }
        ]
    },
    {
        'id': 40,
        'name': 'Маршрут 5',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 41
            },
            {
                'label': 'Детский сад покемонов',
                'targetId': 49
            },
            {
                'label': 'Подземный переход',
                'targetId': 39
            },
            {
                'label': 'Саффрон',
                'targetId': 101
            }
        ]
    },
    {
        'id': 41,
        'name': 'Церулин',
        'connections': [
            {
                'label': 'Маршрут 4',
                'targetId': 42
            },
            {
                'label': 'Покецентр',
                'targetId': 43
            },
            {
                'label': 'Покемаркет',
                'targetId': 44
            },
            {
                'label': 'Веломагазин',
                'targetId': 45
            },
            {
                'label': 'Стадион',
                'targetId': 46
            },
            {
                'label': 'Маршрут 24',
                'targetId': 47
            },
            {
                'label': 'Маршрут 9 · Запад',
                'targetId': 48
            },
            {
                'label': 'Маршрут 5',
                'targetId': 40
            }
        ]
    },
    {
        'id': 42,
        'name': 'Маршрут 4',
        'connections': [
            {
                'label': 'Подземный лаз',
                'targetId': 28
            },
            {
                'label': 'Церулин',
                'targetId': 41
            },
            {
                'label': 'Лунная гора · Выход',
                'targetId': 62
            }
        ]
    },
    {
        'id': 43,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 41
            }
        ]
    },
    {
        'id': 44,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 41
            }
        ]
    },
    {
        'id': 45,
        'name': 'Веломагазин',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 41
            }
        ]
    },
    {
        'id': 46,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 41
            }
        ]
    },
    {
        'id': 47,
        'name': 'Маршрут 24',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 41
            },
            {
                'label': 'Маршрут 25',
                'targetId': 65
            }
        ]
    },
    {
        'id': 48,
        'name': 'Маршрут 9 · Запад',
        'connections': [
            {
                'label': 'Церулин',
                'targetId': 41
            },
            {
                'label': 'Маршрут 9 · Восток',
                'targetId': 66
            }
        ]
    },
    {
        'id': 49,
        'name': 'Детский сад покемонов',
        'connections': [
            {
                'label': 'Маршрут 5',
                'targetId': 40
            }
        ]
    },
    {
        'id': 50,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 37
            }
        ]
    },
    {
        'id': 51,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 37
            }
        ]
    },
    {
        'id': 52,
        'name': 'Клуб покемонов',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 37
            }
        ]
    },
    {
        'id': 53,
        'name': 'Дом рыбака',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 37
            }
        ]
    },
    {
        'id': 54,
        'name': 'Дом Сэмюэла',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 37
            }
        ]
    },
    {
        'id': 55,
        'name': 'Дом обменщицы',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 37
            }
        ]
    },
    {
        'id': 56,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 37
            }
        ]
    },
    {
        'id': 57,
        'name': 'Вермилион · Порт',
        'connections': [
            {
                'label': 'Вермилион',
                'targetId': 37
            }
        ]
    },
    {
        'id': 58,
        'name': 'Пост',
        'connections': [
            {
                'label': 'Маршрут 11',
                'targetId': 36
            },
            {
                'label': 'Маршрут 12 · Юг',
                'targetId': 102
            }
        ]
    },
    {
        'id': 59,
        'name': 'Лабиринт Виридиана · Запад',
        'connections': [
            {
                'label': 'Лабиринт Виридиана',
                'targetId': 26
            },
            {
                'label': 'Лабиринт Виридиана · Глушь',
                'targetId': 68
            }
        ]
    },
    {
        'id': 60,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Маршрут 3',
                'targetId': 28
            }
        ]
    },
    {
        'id': 61,
        'name': 'Лунная гора',
        'connections': [
            {
                'label': 'Маршрут 3',
                'targetId': 28
            },
            {
                'label': 'Лунная гора · Б1',
                'targetId': 64
            }
        ]
    },
    {
        'id': 62,
        'name': 'Лунная гора · Выход',
        'connections': [
            {
                'label': 'Лунная гора · Б2',
                'targetId': 63
            },
            {
                'label': 'Маршрут 4',
                'targetId': 42
            }
        ]
    },
    {
        'id': 63,
        'name': 'Лунная гора · Б2',
        'connections': [
            {
                'label': 'Лунная гора · Б1',
                'targetId': 64
            },
            {
                'label': 'Лунная гора · Выход',
                'targetId': 62
            }
        ]
    },
    {
        'id': 64,
        'name': 'Лунная гора · Б1',
        'connections': [
            {
                'label': 'Лунная гора',
                'targetId': 61
            },
            {
                'label': 'Лунная гора · Б2',
                'targetId': 63
            }
        ]
    },
    {
        'id': 65,
        'name': 'Маршрут 25',
        'connections': [
            {
                'label': 'Маршрут 24',
                'targetId': 47
            },
            {
                'label': 'Дом Билла',
                'targetId': 69
            },
            {
                'label': 'Пещера стража',
                'targetId': null
            }
        ]
    },
    {
        'id': 66,
        'name': 'Маршрут 9 · Восток',
        'connections': [
            {
                'label': 'Маршрут 9 · Запад',
                'targetId': 48
            },
            {
                'label': 'Маршрут 10 · Север',
                'targetId': 70
            }
        ]
    },
    {
        'id': 67,
        'name': 'Лабиринт Виридиана · Юг',
        'connections': [
            {
                'label': 'Лабиринт Виридиана',
                'targetId': 26
            },
            {
                'label': 'Лабиринт Виридиана · Запад',
                'targetId': 59
            }
        ]
    },
    {
        'id': 68,
        'name': 'Лабиринт Виридиана · Глушь',
        'connections': [
            {
                'label': 'Лабиринт Виридиана · Юг',
                'targetId': 67
            }
        ]
    },
    {
        'id': 69,
        'name': 'Дом Билла',
        'connections': [
            {
                'label': 'Маршрут 25',
                'targetId': 65
            }
        ]
    },
    {
        'id': 70,
        'name': 'Маршрут 10 · Север',
        'connections': [
            {
                'label': 'Маршрут 9 · Восток',
                'targetId': 66
            },
            {
                'label': 'Покецентр',
                'targetId': 71
            },
            {
                'label': 'Каменный туннель',
                'targetId': 72
            },
            {
                'label': 'Кладбище Лавендера',
                'targetId': 73
            }
        ]
    },
    {
        'id': 71,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Маршрут 10 · Север',
                'targetId': 70
            }
        ]
    },
    {
        'id': 72,
        'name': 'Каменный туннель',
        'connections': [
            {
                'label': 'Маршрут 10 · Север',
                'targetId': 70
            },
            {
                'label': 'Каменный туннель · Б1',
                'targetId': 74
            }
        ]
    },
    {
        'id': 73,
        'name': 'Кладбище Лавендера',
        'connections': [
            {
                'label': 'Маршрут 10 · Север',
                'targetId': 70
            },
            {
                'label': 'Forlorn Court',
                'targetId': 75
            }
        ]
    },
    {
        'id': 74,
        'name': 'Каменный туннель · Б1',
        'connections': [
            {
                'label': 'Каменный туннель',
                'targetId': 72
            },
            {
                'label': 'Маршрут 10 · Юг',
                'targetId': 76
            }
        ]
    },
    {
        'id': 75,
        'name': 'Forlorn Court',
        'connections': [
            {
                'label': 'Кладбище Лавендера',
                'targetId': 73
            }
        ]
    },
    {
        'id': 76,
        'name': 'Маршрут 10 · Юг',
        'connections': [
            {
                'label': 'Каменный туннель · Б1',
                'targetId': 74
            },
            {
                'label': 'Лавендер',
                'targetId': 77
            }
        ]
    },
    {
        'id': 77,
        'name': 'Лавендер',
        'connections': [
            {
                'label': 'Маршрут 10 · Юг',
                'targetId': 76
            },
            {
                'label': 'Покецентр',
                'targetId': 78
            },
            {
                'label': 'Покемаркет',
                'targetId': 79
            },
            {
                'label': 'Магазин костюмов',
                'targetId': 80
            },
            {
                'label': 'Дом мистера Фудзи',
                'targetId': 81
            },
            {
                'label': 'Башня покемонов',
                'targetId': null
            },
            {
                'label': 'Маршрут 8',
                'targetId': 82
            },
            {
                'label': 'Маршрут 12 · Север',
                'targetId': 83
            }
        ]
    },
    {
        'id': 78,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 77
            }
        ]
    },
    {
        'id': 79,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 77
            }
        ]
    },
    {
        'id': 80,
        'name': 'Магазин костюмов',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 77
            }
        ]
    },
    {
        'id': 81,
        'name': 'Дом мистера Фудзи',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 77
            }
        ]
    },
    {
        'id': 82,
        'name': 'Маршрут 8',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 77
            },
            {
                'label': 'Подземный переход',
                'targetId': 84
            },
            {
                'label': 'Саффрон',
                'targetId': 101
            }
        ]
    },
    {
        'id': 83,
        'name': 'Маршрут 12 · Север',
        'connections': [
            {
                'label': 'Лавендер',
                'targetId': 77
            },
            {
                'label': 'Маршрут 12 · Юг',
                'targetId': 102
            }
        ]
    },
    {
        'id': 84,
        'name': 'Подземный переход',
        'connections': [
            {
                'label': 'Маршрут 8',
                'targetId': 82
            },
            {
                'label': 'Маршрут 7',
                'targetId': 85
            }
        ]
    },
    {
        'id': 85,
        'name': 'Маршрут 7',
        'connections': [
            {
                'label': 'Подземный переход',
                'targetId': 84
            },
            {
                'label': 'Саффрон',
                'targetId': 101
            },
            {
                'label': 'Целадон',
                'targetId': 86
            }
        ]
    },
    {
        'id': 86,
        'name': 'Целадон',
        'connections': [
            {
                'label': 'Маршрут 7',
                'targetId': 85
            },
            {
                'label': 'Покецентр',
                'targetId': 87
            },
            {
                'label': '1-й этаж',
                'targetId': 88
            },
            {
                'label': 'Игровой зал',
                'targetId': 89
            },
            {
                'label': 'Офис',
                'targetId': 90
            },
            {
                'label': 'Стадион',
                'targetId': null
            },
            {
                'label': 'Маршрут 16 · Восток',
                'targetId': 91
            },
            {
                'label': 'Ягодный сад',
                'targetId': 132
            }
        ]
    },
    {
        'id': 87,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Целадон',
                'targetId': 86
            }
        ]
    },
    {
        'id': 88,
        'name': '1-й этаж',
        'connections': [
            {
                'label': 'Целадон',
                'targetId': 86
            },
            {
                'label': '2-й этаж',
                'targetId': 92
            }
        ]
    },
    {
        'id': 89,
        'name': 'Игровой зал',
        'connections': [
            {
                'label': 'Целадон',
                'targetId': 86
            }
        ]
    },
    {
        'id': 90,
        'name': 'Офис',
        'connections': [
            {
                'label': 'Целадон',
                'targetId': 86
            }
        ]
    },
    {
        'id': 91,
        'name': 'Маршрут 16 · Восток',
        'connections': [
            {
                'label': 'Целадон',
                'targetId': 86
            },
            {
                'label': 'Ворота',
                'targetId': 93
            }
        ]
    },
    {
        'id': 92,
        'name': '2-й этаж',
        'connections': [
            {
                'label': '1-й этаж',
                'targetId': 88
            },
            {
                'label': '3-й этаж',
                'targetId': 94
            }
        ]
    },
    {
        'id': 93,
        'name': 'Ворота',
        'connections': [
            {
                'label': 'Маршрут 16 · Восток',
                'targetId': 91
            },
            {
                'label': 'Маршрут 16 · Запад',
                'targetId': 95
            },
            {
                'label': 'Маршрут 17',
                'targetId': 110
            }
        ]
    },
    {
        'id': 94,
        'name': '3-й этаж',
        'connections': [
            {
                'label': '2-й этаж',
                'targetId': 92
            },
            {
                'label': '4-й этаж',
                'targetId': 96
            }
        ]
    },
    {
        'id': 95,
        'name': 'Маршрут 16 · Запад',
        'connections': [
            {
                'label': 'Ворота',
                'targetId': 93
            }
        ]
    },
    {
        'id': 96,
        'name': '4-й этаж',
        'connections': [
            {
                'label': '3-й этаж',
                'targetId': 94
            },
            {
                'label': '5-й этаж',
                'targetId': 97
            }
        ]
    },
    {
        'id': 97,
        'name': '5-й этаж',
        'connections': [
            {
                'label': '4-й этаж',
                'targetId': 96
            },
            {
                'label': 'Крыша',
                'targetId': 98
            }
        ]
    },
    {
        'id': 98,
        'name': 'Крыша',
        'connections': [
            {
                'label': '5-й этаж',
                'targetId': 97
            }
        ]
    },
    {
        'id': 99,
        'name': 'Дорога Победы',
        'connections': [
            {
                'label': 'Плато Индиго',
                'targetId': 100
            },
            {
                'label': 'Пропускной пункт',
                'targetId': 14
            },
            {
                'label': 'Дорога Победы · 2-й этаж',
                'targetId': 114
            }
        ]
    },
    {
        'id': 100,
        'name': 'Плато Индиго',
        'connections': [
            {
                'label': 'Дорога Победы',
                'targetId': 99
            },
            {
                'label': 'Дорога Победы · 3-й этаж',
                'targetId': 115
            },
            {
                'label': 'Покецентр',
                'targetId': 116
            },
            {
                'label': 'Покемаркет',
                'targetId': 117
            },
            {
                'label': 'Лига Канто',
                'targetId': 118
            }
        ]
    },
    {
        'id': 101,
        'name': 'Саффрон',
        'connections': [
            {
                'label': 'Маршрут 5',
                'targetId': 40
            },
            {
                'label': 'Маршрут 6',
                'targetId': 38
            },
            {
                'label': 'Покецентр',
                'targetId': 103
            },
            {
                'label': 'Покемаркет',
                'targetId': 104
            },
            {
                'label': 'Додзё',
                'targetId': 105
            },
            {
                'label': 'Спортзал «Голдс»',
                'targetId': 106
            },
            {
                'label': 'Сильф',
                'targetId': 107
            },
            {
                'label': 'Вокзал',
                'targetId': 108
            },
            {
                'label': 'Стадион',
                'targetId': 109
            },
            {
                'label': 'Маршрут 8',
                'targetId': 82
            },
            {
                'label': 'Маршрут 7',
                'targetId': 85
            }
        ]
    },
    {
        'id': 102,
        'name': 'Маршрут 12 · Юг',
        'connections': [
            {
                'label': 'Пост',
                'targetId': 58
            },
            {
                'label': 'Маршрут 12 · Север',
                'targetId': 83
            },
            {
                'label': 'Маршрут 13',
                'targetId': 119
            }
        ]
    },
    {
        'id': 103,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Саффрон',
                'targetId': 101
            }
        ]
    },
    {
        'id': 104,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Саффрон',
                'targetId': 101
            }
        ]
    },
    {
        'id': 105,
        'name': 'Додзё',
        'connections': [
            {
                'label': 'Саффрон',
                'targetId': 101
            }
        ]
    },
    {
        'id': 106,
        'name': 'Спортзал «Голдс»',
        'connections': [
            {
                'label': 'Саффрон',
                'targetId': 101
            }
        ]
    },
    {
        'id': 107,
        'name': 'Сильф',
        'connections': [
            {
                'label': 'Саффрон',
                'targetId': 101
            }
        ]
    },
    {
        'id': 108,
        'name': 'Вокзал',
        'connections': [
            {
                'label': 'Саффрон',
                'targetId': 101
            }
        ]
    },
    {
        'id': 109,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Саффрон',
                'targetId': 101
            }
        ]
    },
    {
        'id': 110,
        'name': 'Маршрут 17',
        'connections': [
            {
                'label': 'Ворота',
                'targetId': 93
            },
            {
                'label': 'Маршрут 18 · Запад',
                'targetId': 112
            }
        ]
    },
    {
        'id': 111,
        'name': 'Ворота',
        'connections': [
            {
                'label': 'Маршрут 18 · Запад',
                'targetId': 112
            },
            {
                'label': 'Маршрут 18 · Восток',
                'targetId': 113
            }
        ]
    },
    {
        'id': 112,
        'name': 'Маршрут 18 · Запад',
        'connections': [
            {
                'label': 'Маршрут 17',
                'targetId': 110
            },
            {
                'label': 'Ворота',
                'targetId': 111
            }
        ]
    },
    {
        'id': 113,
        'name': 'Маршрут 18 · Восток',
        'connections': [
            {
                'label': 'Ворота',
                'targetId': 111
            },
            {
                'label': 'Фуксия',
                'targetId': 122
            }
        ]
    },
    {
        'id': 114,
        'name': 'Дорога Победы · 2-й этаж',
        'connections': [
            {
                'label': 'Дорога Победы',
                'targetId': 99
            },
            {
                'label': 'Дорога Победы · 3-й этаж',
                'targetId': 115
            }
        ]
    },
    {
        'id': 115,
        'name': 'Дорога Победы · 3-й этаж',
        'connections': [
            {
                'label': 'Дорога Победы · 2-й этаж',
                'targetId': 114
            },
            {
                'label': 'Плато Индиго',
                'targetId': 100
            }
        ]
    },
    {
        'id': 116,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Плато Индиго',
                'targetId': 100
            }
        ]
    },
    {
        'id': 117,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Плато Индиго',
                'targetId': 100
            }
        ]
    },
    {
        'id': 118,
        'name': 'Лига Канто',
        'connections': [
            {
                'label': 'Плато Индиго',
                'targetId': 100
            }
        ]
    },
    {
        'id': 119,
        'name': 'Маршрут 13',
        'connections': [
            {
                'label': 'Маршрут 12 · Юг',
                'targetId': 102
            },
            {
                'label': 'Маршрут 14',
                'targetId': 120
            }
        ]
    },
    {
        'id': 120,
        'name': 'Маршрут 14',
        'connections': [
            {
                'label': 'Маршрут 13',
                'targetId': 119
            },
            {
                'label': 'Маршрут 15',
                'targetId': 121
            }
        ]
    },
    {
        'id': 121,
        'name': 'Маршрут 15',
        'connections': [
            {
                'label': 'Маршрут 14',
                'targetId': 120
            },
            {
                'label': 'Фуксия',
                'targetId': 122
            }
        ]
    },
    {
        'id': 122,
        'name': 'Фуксия',
        'connections': [
            {
                'label': 'Маршрут 18 · Восток',
                'targetId': 113
            },
            {
                'label': 'Маршрут 15',
                'targetId': 121
            },
            {
                'label': 'Покецентр',
                'targetId': 123
            },
            {
                'label': 'Покемаркет',
                'targetId': 124
            },
            {
                'label': 'Дом рыбака',
                'targetId': 125
            },
            {
                'label': 'Дом обменщицы',
                'targetId': 126
            },
            {
                'label': 'Стадион',
                'targetId': 127
            },
            {
                'label': 'Холл',
                'targetId': 128
            },
            {
                'label': 'Маршрут 19 · Пляж',
                'targetId': 129
            }
        ]
    },
    {
        'id': 123,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 122
            }
        ]
    },
    {
        'id': 124,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 122
            }
        ]
    },
    {
        'id': 125,
        'name': 'Дом рыбака',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 122
            }
        ]
    },
    {
        'id': 126,
        'name': 'Дом обменщицы',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 122
            }
        ]
    },
    {
        'id': 127,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 122
            }
        ]
    },
    {
        'id': 128,
        'name': 'Холл',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 122
            },
            {
                'label': 'Сафари-зона · Вход',
                'targetId': null
            },
            {
                'label': 'Лес усилий · 1',
                'targetId': null
            }
        ]
    },
    {
        'id': 129,
        'name': 'Маршрут 19 · Пляж',
        'connections': [
            {
                'label': 'Фуксия',
                'targetId': 122
            }
        ]
    },
    {
        'id': 130,
        'name': 'Маршрут 26',
        'connections': [
            {
                'label': 'Пропускной пункт',
                'targetId': 14,
            },
            {
                'label': 'Маршрут 27',
                'targetId': 131
            }
        ]
    },
    {
        'id': 131,
        'name': 'Маршрут 27',
        'connections': [
            {
                'label': 'Маршрут 26',
                'targetId': 130
            },
            {
                'label': 'Нью-Барк',
                'targetId': 0
            }
        ]
    },
    {
        'id': 132,
        'name': 'Ягодный сад',
        'connections': [
            {
                'label': 'Целадон',
                'targetId': 86
            }
        ]
    }
]

const JOHTO = [
    {
        'id': 1,
        'name': 'Нью-Барк',
        'connections': [
            {
                'label': 'Лаборатория Элма',
                'targetId': 2
            },
            {
                'label': 'Маршрут 29',
                'targetId': 3
            },
            {
                'label': 'Маршрут 27',
                'targetId': 0
            },
            {
                'label': 'Водопады Тодзё',
                'targetId': 96
            }
        ]
    },
    {
        'id': 2,
        'name': 'Лаборатория Элма',
        'connections': [
            {
                'label': 'Нью-Барк',
                'targetId': 1
            }
        ]
    },
    {
        'id': 3,
        'name': 'Маршрут 29',
        'connections': [
            {
                'label': 'Нью-Барк',
                'targetId': 1
            },
            {
                'label': 'Черригров',
                'targetId': 4
            }
        ]
    },
    {
        'id': 4,
        'name': 'Черригров',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 5
            },
            {
                'label': 'Покемаркет',
                'targetId': 6
            },
            {
                'label': 'Маршрут 29',
                'targetId': 3
            },
            {
                'label': 'Маршрут 30',
                'targetId': 7
            }
        ]
    },
    {
        'id': 5,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Черригров',
                'targetId': 4
            }
        ]
    },
    {
        'id': 6,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Черригров',
                'targetId': 4
            }
        ]
    },
    {
        'id': 7,
        'name': 'Маршрут 30',
        'connections': [
            {
                'label': 'Черригров',
                'targetId': 4
            },
            {
                'label': 'Маршрут 31',
                'targetId': 8
            }
        ]
    },
    {
        'id': 8,
        'name': 'Маршрут 31',
        'connections': [
            {
                'label': 'Маршрут 30',
                'targetId': 7
            },
            {
                'label': 'Тёмная пещера',
                'targetId': 9
            },
            {
                'label': 'Вайолет',
                'targetId': 10
            }
        ]
    },
    {
        'id': 9,
        'name': 'Тёмная пещера',
        'connections': [
            {
                'label': 'Маршрут 31',
                'targetId': 8
            }
        ]
    },
    {
        'id': 10,
        'name': 'Вайолет',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 11
            },
            {
                'label': 'Покемаркет',
                'targetId': 12
            },
            {
                'label': 'Стадион',
                'targetId': 13
            },
            {
                'label': 'Маршрут 31',
                'targetId': 8
            },
            {
                'label': 'Башня Спраут',
                'targetId': 14
            },
            {
                'label': 'Маршрут 32',
                'targetId': 15
            },
            {
                'label': 'Маршрут 36',
                'targetId': 16
            }
        ]
    },
    {
        'id': 11,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Вайолет',
                'targetId': 10
            }
        ]
    },
    {
        'id': 12,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Вайолет',
                'targetId': 10
            }
        ]
    },
    {
        'id': 13,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Вайолет',
                'targetId': 10
            }
        ]
    },
    {
        'id': 14,
        'name': 'Башня Спраут',
        'connections': [
            {
                'label': 'Вайолет',
                'targetId': 10
            },
            {
                'label': 'Башня Спраут · 2-й этаж',
                'targetId': 40
            }
        ]
    },
    {
        'id': 15,
        'name': 'Маршрут 32',
        'connections': [
            {
                'label': 'Вайолет',
                'targetId': 10
            },
            {
                'label': 'Покецентр',
                'targetId': 30
            },
            {
                'label': 'Руины Альфа',
                'targetId': 15
            },
            {
                'label': 'Пещера Юнион',
                'targetId': 29
            }
        ]
    },
    {
        'id': 16,
        'name': 'Маршрут 36',
        'connections': [
            {
                'label': 'Национальный парк',
                'targetId': 17
            },
            {
                'label': 'Вайолет',
                'targetId': 10
            },
            {
                'label': 'Маршрут 35',
                'targetId': 18
            },
            {
                'label': 'Руины Альфа',
                'targetId': 41
            },
            {
                'label': 'Маршрут 37',
                'targetId': 42
            }
        ]
    },
    {
        'id': 17,
        'name': 'Национальный парк',
        'connections': [
            {
                'label': 'Маршрут 35',
                'targetId': 18
            },
            {
                'label': 'Маршрут 36',
                'targetId': 16
            }
        ]
    },
    {
        'id': 18,
        'name': 'Маршрут 35',
        'connections': [
            {
                'label': 'Голденрод',
                'targetId': 19
            },
            {
                'label': 'Национальный парк',
                'targetId': 17
            },
            {
                'label': 'Маршрут 36',
                'targetId': 16
            }
        ]
    },
    {
        'id': 19,
        'name': 'Голденрод',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 20
            },
            {
                'label': 'Стадион',
                'targetId': 21
            },
            {
                'label': 'Маршрут 34',
                'targetId': 22
            },
            {
                'label': 'Универмаг',
                'targetId': 34
            },
            {
                'label': 'Радиовышка',
                'targetId': 35
            },
            {
                'label': 'Подземка',
                'targetId': 36
            },
            {
                'label': 'Веломагазин',
                'targetId': 37
            },
            {
                'label': 'Цветочный магазин',
                'targetId': 38
            },
            {
                'label': 'Вокзал',
                'targetId': 39
            },
            {
                'label': 'Маршрут 35',
                'targetId': 18
            }
        ]
    },
    {
        'id': 20,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Голденрод',
                'targetId': 19
            }
        ]
    },
    {
        'id': 21,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Голденрод',
                'targetId': 19
            }
        ]
    },
    {
        'id': 22,
        'name': 'Маршрут 34',
        'connections': [
            {
                'label': 'Лес Илекс',
                'targetId': 23
            },
            {
                'label': 'Детский сад',
                'targetId': 33
            },
            {
                'label': 'Голденрод',
                'targetId': 19
            }
        ]
    },
    {
        'id': 23,
        'name': 'Лес Илекс',
        'connections': [
            {
                'label': 'Азалия',
                'targetId': 24
            },
            {
                'label': 'Маршрут 34',
                'targetId': 22
            }
        ]
    },
    {
        'id': 24,
        'name': 'Азалия',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 25
            },
            {
                'label': 'Покемаркет',
                'targetId': 26
            },
            {
                'label': 'Стадион',
                'targetId': 27
            },
            {
                'label': 'Маршрут 33',
                'targetId': 28
            },
            {
                'label': 'Колодец Слоупоков',
                'targetId': 32
            },
            {
                'label': 'Лес Илекс',
                'targetId': 23
            }
        ]
    },
    {
        'id': 25,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Азалия',
                'targetId': 24
            }
        ]
    },
    {
        'id': 26,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Азалия',
                'targetId': 24
            }
        ]
    },
    {
        'id': 27,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Азалия',
                'targetId': 24
            }
        ]
    },
    {
        'id': 28,
        'name': 'Маршрут 33',
        'connections': [
            {
                'label': 'Пещера Юнион',
                'targetId': 29
            },
            {
                'label': 'Азалия',
                'targetId': 24
            }
        ]
    },
    {
        'id': 29,
        'name': 'Пещера Юнион',
        'connections': [
            {
                'label': 'Маршрут 32',
                'targetId': 15
            },
            {
                'label': 'Пещера Юнион · Б1',
                'targetId': 31
            },
            {
                'label': 'Маршрут 33',
                'targetId': 28
            }
        ]
    },
    {
        'id': 30,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Маршрут 32',
                'targetId': 15
            }
        ]
    },
    {
        'id': 31,
        'name': 'Пещера Юнион · Б1',
        'connections': [
            {
                'label': 'Пещера Юнион',
                'targetId': 29
            }
        ]
    },
    {
        'id': 32,
        'name': 'Колодец Слоупоков',
        'connections': [
            {
                'label': 'Азалия',
                'targetId': 24
            },
            {
                'label': 'Колодец Слоупоков · Б1',
                'targetId': 43
            }
        ]
    },
    {
        'id': 33,
        'name': 'Детский сад',
        'connections': [
            {
                'label': 'Маршрут 34',
                'targetId': 22
            }
        ]
    },
    {
        'id': 34,
        'name': 'Универмаг',
        'connections': [
            {
                'label': 'Голденрод',
                'targetId': 19
            },
            {
                'label': 'Универмаг · 2-й этаж',
                'targetId': 44
            },
            {
                'label': 'Универмаг · Подвал',
                'targetId': 45
            }
        ]
    },
    {
        'id': 35,
        'name': 'Радиовышка',
        'connections': [
            {
                'label': 'Голденрод',
                'targetId': 19
            },
            {
                'label': 'Радиовышка · Верхний этаж',
                'targetId': 46
            }
        ]
    },
    {
        'id': 36,
        'name': 'Подземка',
        'connections': [
            {
                'label': 'Голденрод',
                'targetId': 19
            }
        ]
    },
    {
        'id': 37,
        'name': 'Веломагазин',
        'connections': [
            {
                'label': 'Голденрод',
                'targetId': 19
            }
        ]
    },
    {
        'id': 38,
        'name': 'Цветочный магазин',
        'connections': [
            {
                'label': 'Голденрод',
                'targetId': 19
            }
        ]
    },
    {
        'id': 39,
        'name': 'Вокзал',
        'connections': [
            {
                'label': 'Голденрод',
                'targetId': 19
            }
        ]
    },
    {
        'id': 40,
        'name': 'Башня Спраут · 2-й этаж',
        'connections': [
            {
                'label': 'Башня Спраут',
                'targetId': 14
            },
            {
                'label': 'Башня Спраут · 3-й этаж',
                'targetId': 47
            }
        ]
    },
    {
        'id': 41,
        'name': 'Руины Альфа',
        'connections': [
            {
                'label': 'Маршрут 32',
                'targetId': 15
            },
            {
                'label': 'Исследовательский центр',
                'targetId': 48
            },
            {
                'label': 'Маршрут 36',
                'targetId': 16
            }
        ]
    },
    {
        'id': 42,
        'name': 'Маршрут 37',
        'connections': [
            {
                'label': 'Маршрут 36',
                'targetId': 16
            },
            {
                'label': 'Экрутик',
                'targetId': 49
            }
        ]
    },
    {
        'id': 43,
        'name': 'Колодец Слоупоков · Б1',
        'connections': [
            {
                'label': 'Колодец Слоупоков',
                'targetId': 32
            }
        ]
    },
    {
        'id': 44,
        'name': 'Универмаг · 2-й этаж',
        'connections': [
            {
                'label': 'Универмаг',
                'targetId': 34
            },
            {
                'label': 'Универмаг · 3-й этаж',
                'targetId': 53
            }
        ]
    },
    {
        'id': 45,
        'name': 'Универмаг · Подвал',
        'connections': [
            {
                'label': 'Универмаг',
                'targetId': 34
            },
            {
                'label': 'Склад под универмагом',
                'targetId': 54
            }
        ]
    },
    {
        'id': 46,
        'name': 'Радиовышка · Верхний этаж',
        'connections': [
            {
                'label': 'Радиовышка',
                'targetId': 35
            }
        ]
    },
    {
        'id': 47,
        'name': 'Башня Спраут · 3-й этаж',
        'connections': [
            {
                'label': 'Башня Спраут · 2-й этаж',
                'targetId': 40
            }
        ]
    },
    {
        'id': 48,
        'name': 'Исследовательский центр',
        'connections': [
            {
                'label': 'Руины Альфа',
                'targetId': 41
            }
        ]
    },
    {
        'id': 49,
        'name': 'Экрутик',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 50
            },
            {
                'label': 'Покемаркет',
                'targetId': 51
            },
            {
                'label': 'Стадион',
                'targetId': 52
            },
            {
                'label': 'Маршрут 37',
                'targetId': 42
            },
            {
                'label': 'Театр танца',
                'targetId': 55
            },
            {
                'label': 'Сгоревшая башня',
                'targetId': 56
            },
            {
                'label': 'Колокольная башня',
                'targetId': null
            },
            {
                'label': 'Маршрут 38',
                'targetId': 57
            },
            {
                'label': 'Маршрут 42',
                'targetId': 58
            }
        ]
    },
    {
        'id': 50,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Экрутик',
                'targetId': 49
            }
        ]
    },
    {
        'id': 51,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Экрутик',
                'targetId': 49
            }
        ]
    },
    {
        'id': 52,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Экрутик',
                'targetId': 49
            }
        ]
    },
    {
        'id': 53,
        'name': 'Универмаг · 3-й этаж',
        'connections': [
            {
                'label': 'Универмаг · 2-й этаж',
                'targetId': 44
            },
            {
                'label': 'Универмаг · 4-й этаж',
                'targetId': 59
            }
        ]
    },
    {
        'id': 54,
        'name': 'Склад под универмагом',
        'connections': [
            {
                'label': 'Универмаг · Подвал',
                'targetId': 45
            }
        ]
    },
    {
        'id': 55,
        'name': 'Театр танца',
        'connections': [
            {
                'label': 'Экрутик',
                'targetId': 49
            }
        ]
    },
    {
        'id': 56,
        'name': 'Сгоревшая башня',
        'connections': [
            {
                'label': 'Экрутик',
                'targetId': 49
            },
            {
                'label': 'Сгоревшая башня · Нижний ярус',
                'targetId': 60
            }
        ]
    },
    {
        'id': 57,
        'name': 'Маршрут 38',
        'connections': [
            {
                'label': 'Экрутик',
                'targetId': 49
            },
            {
                'label': 'Маршрут 39',
                'targetId': 61
            }
        ]
    },
    {
        'id': 58,
        'name': 'Маршрут 42',
        'connections': [
            {
                'label': 'Экрутик',
                'targetId': 49
            },
            {
                'label': 'Гора Мортар',
                'targetId': 62
            },
            {
                'label': 'Махогани',
                'targetId': 63
            }
        ]
    },
    {
        'id': 59,
        'name': 'Универмаг · 4-й этаж',
        'connections': [
            {
                'label': 'Универмаг · 3-й этаж',
                'targetId': 53
            },
            {
                'label': 'Универмаг · 5-й этаж',
                'targetId': 66
            }
        ]
    },
    {
        'id': 60,
        'name': 'Сгоревшая башня · Нижний ярус',
        'connections': [
            {
                'label': 'Сгоревшая башня',
                'targetId': 56
            }
        ]
    },
    {
        'id': 61,
        'name': 'Маршрут 39',
        'connections': [
            {
                'label': 'Маршрут 38',
                'targetId': 57
            },
            {
                'label': 'Ферма Му-му',
                'targetId': 67
            },
            {
                'label': 'Оливин',
                'targetId': 68
            }
        ]
    },
    {
        'id': 62,
        'name': 'Гора Мортар',
        'connections': [
            {
                'label': 'Маршрут 42',
                'targetId': 58
            },
            {
                'label': 'Гора Мортар · Верхняя пещера',
                'targetId': 72
            }
        ]
    },
    {
        'id': 63,
        'name': 'Махогани',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 64
            },
            {
                'label': 'Стадион',
                'targetId': 65
            },
            {
                'label': 'Маршрут 42',
                'targetId': 58
            },
            {
                'label': 'Сувенирная лавка',
                'targetId': 73
            },
            {
                'label': 'Маршрут 43',
                'targetId': 74
            },
            {
                'label': 'Маршрут 44',
                'targetId': 75
            }
        ]
    },
    {
        'id': 64,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Махогани',
                'targetId': 63
            }
        ]
    },
    {
        'id': 65,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Махогани',
                'targetId': 63
            }
        ]
    },
    {
        'id': 66,
        'name': 'Универмаг · 5-й этаж',
        'connections': [
            {
                'label': 'Универмаг · 4-й этаж',
                'targetId': 59
            },
            {
                'label': 'Универмаг · 6-й этаж',
                'targetId': 76
            }
        ]
    },
    {
        'id': 67,
        'name': 'Ферма Му-му',
        'connections': [
            {
                'label': 'Маршрут 39',
                'targetId': 61
            }
        ]
    },
    {
        'id': 68,
        'name': 'Оливин',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 69
            },
            {
                'label': 'Покемаркет',
                'targetId': 70
            },
            {
                'label': 'Стадион',
                'targetId': 71
            },
            {
                'label': 'Маршрут 39',
                'targetId': 61
            },
            {
                'label': 'Сверкающий маяк',
                'targetId': 77
            },
            {
                'label': 'Порт',
                'targetId': 78
            },
            {
                'label': 'Маршрут 40',
                'targetId': 79
            }
        ]
    },
    {
        'id': 69,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Оливин',
                'targetId': 68
            }
        ]
    },
    {
        'id': 70,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Оливин',
                'targetId': 68
            }
        ]
    },
    {
        'id': 71,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Оливин',
                'targetId': 68
            }
        ]
    },
    {
        'id': 72,
        'name': 'Гора Мортар · Верхняя пещера',
        'connections': [
            {
                'label': 'Гора Мортар',
                'targetId': 62
            }
        ]
    },
    {
        'id': 73,
        'name': 'Сувенирная лавка',
        'connections': [
            {
                'label': 'Махогани',
                'targetId': 63
            },
            {
                'label': 'Убежище Ракеты',
                'targetId': 80
            }
        ]
    },
    {
        'id': 74,
        'name': 'Маршрут 43',
        'connections': [
            {
                'label': 'Махогани',
                'targetId': 63
            },
            {
                'label': 'Озеро Ярости',
                'targetId': 81
            }
        ]
    },
    {
        'id': 75,
        'name': 'Маршрут 44',
        'connections': [
            {
                'label': 'Махогани',
                'targetId': 63
            },
            {
                'label': 'Ледяной путь',
                'targetId': 82
            }
        ]
    },
    {
        'id': 76,
        'name': 'Универмаг · 6-й этаж',
        'connections': [
            {
                'label': 'Универмаг · 5-й этаж',
                'targetId': 66
            }
        ]
    },
    {
        'id': 77,
        'name': 'Сверкающий маяк',
        'connections': [
            {
                'label': 'Оливин',
                'targetId': 68
            },
            {
                'label': 'Сверкающий маяк · Вершина',
                'targetId': 83
            }
        ]
    },
    {
        'id': 78,
        'name': 'Порт',
        'connections': [
            {
                'label': 'Оливин',
                'targetId': 68
            }
        ]
    },
    {
        'id': 79,
        'name': 'Маршрут 40',
        'connections': [
            {
                'label': 'Оливин',
                'targetId': 68
            }
        ]
    },
    {
        'id': 80,
        'name': 'Убежище Ракеты',
        'connections': [
            {
                'label': 'Сувенирная лавка',
                'targetId': 73
            },
            {
                'label': 'Убежище Ракеты · Б2',
                'targetId': 84
            }
        ]
    },
    {
        'id': 81,
        'name': 'Озеро Ярости',
        'connections': [
            {
                'label': 'Маршрут 43',
                'targetId': 74
            }
        ]
    },
    {
        'id': 82,
        'name': 'Ледяной путь',
        'connections': [
            {
                'label': 'Маршрут 44',
                'targetId': 75
            },
            {
                'label': 'Ледяной путь · Б1',
                'targetId': 85
            }
        ]
    },
    {
        'id': 83,
        'name': 'Сверкающий маяк · Вершина',
        'connections': [
            {
                'label': 'Сверкающий маяк',
                'targetId': 77
            }
        ]
    },
    {
        'id': 84,
        'name': 'Убежище Ракеты · Б2',
        'connections': [
            {
                'label': 'Убежище Ракеты',
                'targetId': 80
            },
            {
                'label': 'Убежище Ракеты · Б3',
                'targetId': 86
            }
        ]
    },
    {
        'id': 85,
        'name': 'Ледяной путь · Б1',
        'connections': [
            {
                'label': 'Ледяной путь',
                'targetId': 82
            },
            {
                'label': 'Ледяной путь · Б2',
                'targetId': 87
            }
        ]
    },
    {
        'id': 86,
        'name': 'Убежище Ракеты · Б3',
        'connections': [
            {
                'label': 'Убежище Ракеты · Б2',
                'targetId': 84
            }
        ]
    },
    {
        'id': 87,
        'name': 'Ледяной путь · Б2',
        'connections': [
            {
                'label': 'Ледяной путь · Б1',
                'targetId': 85
            },
            {
                'label': 'Ледяной путь · Б3',
                'targetId': 88
            }
        ]
    },
    {
        'id': 88,
        'name': 'Ледяной путь · Б3',
        'connections': [
            {
                'label': 'Ледяной путь · Б2',
                'targetId': 87
            },
            {
                'label': 'Блэкторн',
                'targetId': 89
            }
        ]
    },
    {
        'id': 89,
        'name': 'Блэкторн',
        'connections': [
            {
                'label': 'Покецентр',
                'targetId': 90
            },
            {
                'label': 'Покемаркет',
                'targetId': 91
            },
            {
                'label': 'Стадион',
                'targetId': 92
            },
            {
                'label': 'Ледяной путь · Б3',
                'targetId': 88
            },
            {
                'label': 'Маршрут 45',
                'targetId': 93
            }
        ]
    },
    {
        'id': 90,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Блэкторн',
                'targetId': 89
            }
        ]
    },
    {
        'id': 91,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Блэкторн',
                'targetId': 89
            }
        ]
    },
    {
        'id': 92,
        'name': 'Стадион',
        'connections': [
            {
                'label': 'Блэкторн',
                'targetId': 89
            }
        ]
    },
    {
        'id': 93,
        'name': 'Маршрут 45',
        'connections': [
            {
                'label': 'Блэкторн',
                'targetId': 89
            },
            {
                'label': 'Тёмная пещера · Север',
                'targetId': 94
            },
            {
                'label': 'Маршрут 46',
                'targetId': 95
            }
        ]
    },
    {
        'id': 94,
        'name': 'Тёмная пещера · Север',
        'connections': [
            {
                'label': 'Маршрут 45',
                'targetId': 93
            }
        ]
    },
    {
        'id': 95,
        'name': 'Маршрут 46',
        'connections': [
            {
                'label': 'Маршрут 29',
                'targetId': 3
            }
        ]
    },
    {
        'id': 96,
        'name': 'Водопады Тодзё',
        'connections': [
            {
                'label': 'Нью-Барк',
                'targetId': 1
            },
            {
                'label': 'Плато Лиги Джото',
                'targetId': 97
            },
        ]
    },
    {
        'id': 97,
        'name': 'Плато Лиги Джото',
        'connections': [
            {
                'label': 'Водопады Тодзё',
                'targetId': 96
            },
            {
                'label': 'Покецентр',
                'targetId': 98
            },
            {
                'label': 'Покемаркет',
                'targetId': 99
            },
            {
                'label': 'Лига Джото',
                'targetId': 100
            },
            {
                'label': 'Серебряная гора',
                'targetId': 101
            },
        ]
    },
    {
        'id': 98,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Плато Лиги Джото',
                'targetId': 97
            },
        ]
    },
    {
        'id': 99,
        'name': 'Покемаркет',
        'connections': [
            {
                'label': 'Плато Лиги Джото',
                'targetId': 97
            },
        ]
    },
    {
        'id': 100,
        'name': 'Лига Джото',
        'connections': [
            {
                'label': 'Плато Лиги Джото',
                'targetId': 97
            },
        ]
    },
    {
        'id': 101,
        'name': 'Серебряная гора',
        'connections': [
            {
                'label': 'Серебряная гора · 1-й этаж',
                'targetId': 102
            },
            {
                'label': 'Покецентр',
                'targetId': 104
            },
            {
                'label': 'Маршрут 28',
                'targetId': null
            },
            {
                'label': 'Плато Лиги Джото',
                'targetId': 97
            },
        ]
    },
    {
        'id': 102,
        'name': 'Серебряная гора · 1-й этаж',
        'connections': [
            {
                'label': 'Серебряная гора',
                'targetId': 101
            },
            {
                'label': 'Серебряная гора · 2-й этаж',
                'targetId': 103
            },
        ]
    },
    {
        'id': 103,
        'name': 'Серебряная гора · 2-й этаж',
        'connections': [
            {
                'label': 'Серебряная гора · 1-й этаж',
                'targetId': 102
            },
        ]
    },
    {
        'id': 104,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Серебряная гора',
                'targetId': 101
            },
        ]
    },
];

const FAIR = [
    {
        'id': 1,
        'name': 'Ярмарочная площадка',
        'connections': [
            {
                'label': 'Парк развлечений',
                'targetId': 2
            },
            {
                'label': 'Музей истории',
                'targetId': 3
            },
            {
                'label': 'Игротека',
                'targetId': 1
            },
            {
                'label': 'Бойцовский клуб',
                'targetId': 4
            },
            {
                'label': 'Лаборатория',
                'targetId': 5
            },
            {
                'label': 'Обменный пункт',
                'targetId': 1
            },
            {
                'label': 'Торговая зона',
                'targetId': 1
            }
        ]
    },
    {
        'id': 2,
        'name': 'Парк развлечений',
        'connections': [
            {
                'label': 'Ярмарочная площадка',
                'targetId': 1
            },
            {
                'label': 'Цирк',
                'targetId': 6
            },
            {
                'label': 'Тир',
                'targetId': 7
            }
        ]
    },
    {
        'id': 3,
        'name': 'Музей истории',
        'connections': [
            {
                'label': 'Ярмарочная площадка',
                'targetId': 1
            }
        ]
    },
    {
        'id': 4,
        'name': 'Бойцовский клуб',
        'connections': [
            {
                'label': 'Ярмарочная площадка',
                'targetId': 1
            },
            {
                'label': 'Дикая охота',
                'targetId': 8
            },
            {
                'label': 'Дорога чемпиона',
                'targetId': 9
            }
        ]
    },
    {
        'id': 5,
        'name': 'Лаборатория',
        'connections': [
            {
                'label': 'Ярмарочная площадка',
                'targetId': 1
            }
        ]
    },
    {
        'id': 6,
        'name': 'Цирк',
        'connections': [
            {
                'label': 'Парк развлечений',
                'targetId': 2
            }
        ]
    },
    {
        'id': 7,
        'name': 'Тир',
        'connections': [
            {
                'label': 'Парк развлечений',
                'targetId': 2
            }
        ]
    },
    {
        'id': 8,
        'name': 'Дикая охота',
        'connections': [
            {
                'label': 'Бойцовский клуб',
                'targetId': 4
            },
            {
                'label': 'Склад',
                'targetId': 10
            }
        ]
    },
    {
        'id': 9,
        'name': 'Дорога чемпиона',
        'connections': [
            {
                'label': 'Бойцовский клуб',
                'targetId': 4
            }
        ]
    },
    {
        'id': 10,
        'name': 'Склад',
        'connections': [
            {
                'label': 'Дикая охота',
                'targetId': 8
            },
        ]
    },
];

const EVENT =  [
    {
        'id': 1,
        'name': 'Площадь Рождества',
        'connections': [
            {
                'label': 'Новогодняя Алабастия',
                'targetId': 2
            },
            {
                'label': 'Покецентр',
                'targetId': 4
            },
            {
                'label': 'Дом Санты',
                'targetId': 5
            },
            {
                'label': 'Волшебный мост',
                'targetId': 6
            },
            {
                'label': 'Фабрика игрушек',
                'targetId': 7
            },
            {
                'label': 'Магазинчик печенья',
                'targetId': 8
            },
            {
                'label': 'Ворота в Лапландию',
                'targetId': 9
            },
            {
                'label': 'Замёрзший вулкан',
                'targetId': 10
            }
        ]
    },
    {
        'id': 2,
        'name': 'Новогодняя Алабастия',
        'connections': [
            {
                'label': 'Лаборатория профессора Оука',
                'targetId': 3
            },
            {
                'label': 'Площадь Рождества',
                'targetId': 1
            }
        ]
    },
    {
        'id': 3,
        'name': 'Лаборатория профессора Оука',
        'connections': [
            {
                'label': 'Новогодняя Алабастия',
                'targetId': 2
            }
        ]
    },
    {
        'id': 4,
        'name': 'Покецентр',
        'connections': [
            {
                'label': 'Площадь Рождества',
                'targetId': 1
            },
            {
                'label': 'Открыть питомник',
                'targetId': 4
            }
        ]
    },
    {
        'id': 5,
        'name': 'Дом Санты',
        'connections': [
            {
                'label': 'Площадь Рождества',
                'targetId': 1
            },
            {
                'label': 'Кабинет Санты',
                'targetId': 11
            }
        ]
    },
    {
        'id': 6,
        'name': 'Волшебный мост',
        'connections': [
            {
                'label': 'Площадь Рождества',
                'targetId': 1
            },
            {
                'label': 'Осквернённое кладбище',
                'targetId': 12
            }
        ]
    },
    {
        'id': 7,
        'name': 'Фабрика игрушек',
        'connections': [
            {
                'label': 'Площадь Рождества',
                'targetId': 1
            }
        ]
    },
    {
        'id': 8,
        'name': 'Магазинчик печенья',
        'connections': [
            {
                'label': 'Площадь Рождества',
                'targetId': 1
            }
        ]
    },
    {
        'id': 9,
        'name': 'Ворота в Лапландию',
        'connections': [
            {
                'label': 'Площадь Рождества',
                'targetId': 1
            },
            {
                'label': 'Замёрзший лес',
                'targetId': 13
            }
        ]
    },
    {
        'id': 10,
        'name': 'Замёрзший вулкан',
        'connections': [
            {
                'label': 'Площадь Рождества',
                'targetId': 1
            }
        ]
    },
    {
        'id': 11,
        'name': 'Кабинет Санты',
        'connections': [
            {
                'label': 'Дом Санты',
                'targetId': 5
            }
        ]
    },
    {
        'id': 12,
        'name': 'Осквернённое кладбище',
        'connections': [
            {
                'label': 'Волшебный мост',
                'targetId': 6
            }
        ]
    },
    {
        'id': 13,
        'name': 'Замёрзший лес',
        'connections': [
            {
                'label': 'Ворота в Лапландию',
                'targetId': 9
            },
            {
                'label': 'Ледяное озеро',
                'targetId': 14
            },
            {
                'label': 'Обледенелая пещера',
                'targetId': 15
            }
        ]
    },
    {
        'id': 14,
        'name': 'Ледяное озеро',
        'connections': [
            {
                'label': 'Замёрзший лес',
                'targetId': 13
            }
        ]
    },
    {
        'id': 15,
        'name': 'Обледенелая пещера',
        'connections': [
            {
                'label': 'Замёрзший лес',
                'targetId': 13
            }
        ]
    }
];

const REGIONS = {
    'Ивент': EVENT,
    'Ярмарка': FAIR,
    'Канто': KANTO,
    'Джото': JOHTO
};

const KANTO_ACTIONS_LOCATIONS = [
    'Алабастия',
    'Маршрут 1',
    'Виридиан',
    'Маршрут 22',
    'Маршрут 2 · Юг',
    'Лес Виридиана',
    'Пещера Диглеттов · Вход 2',
    'Пещера Диглеттов',
    'Пьютер',
    'Маршрут 3',
    'Лунная гора',
    'Лунная гора · Б2',
    'Маршрут 4',
    'Церулин',
    'Дом Билла',
    'Детский сад покемонов',
    'Маршрут 10 · Север',
    'Каменный туннель',
    'Каменный туннель · Б1',
    'Лавендер',
    'Маршрут 8',
    'Маршрут 7',
    'Вермилион',
    'Маршрут 11',
    'Маршрут 13',
    'Маршрут 14',
    'Маршрут 15',
    'Маршрут 26',
    'Маршрут 27'
];

const JOHTO_ACTIONS_LOCATIONS = [
    'Нью-Барк',
    'Маршрут 29',
    'Черригров',
    'Маршрут 30',
    'Маршрут 31',
    'Тёмная пещера',
    'Вайолет',
    'Маршрут 32',
    'Маршрут 33',
    'Азалия',
    'Колодец Слоупоков',
    'Лес Илекс',
    'Маршрут 34',
    'Маршрут 35',
    'Маршрут 36',
    'Маршрут 38',
    'Оливин',
    'Гора Мортар',
    'Маршрут 44',
    'Маршрут 46',
];

const ACTIONS_LOCATIONS = {
    'Канто': KANTO_ACTIONS_LOCATIONS,
    'Джото': JOHTO_ACTIONS_LOCATIONS
}

const MUSEUM_OPPONENTS = [
    {
        name: 'Гравелер',
        weaknesses: ['Водный', 'Травяной', 'Ледяной', 'Боевой', 'Земляной', 'Стальной'],
        strength: ['Нормальный', 'Огненный', 'Летающий', 'Каменный', 'Ядовитый', 'Электрический']
    },
    {
        name: 'Клойстер',
        weaknesses: ['Травяной', 'Электрический', 'Боевой', 'Каменный'],
        strength: ['Водный', 'Ледяной']
    },
    {
        name: 'Кангасхан',
        weaknesses: ['Боевой'],
        strength: ['Призрачный']
    },
    {
        name: 'Аэродактиль',
        weaknesses: ['Водный', 'Электрический', 'Ледяной', 'Каменный', 'Стальной'],
        strength: ['Нормальный', 'Огненный', 'Ядовитый', 'Летающий', 'Насекомый', 'Земляной']
    },
    {
        name: 'Кробат',
        weaknesses: ['Электрический', 'Ледяной', 'Психический', 'Каменный'],
        strength: ['Ядовитый', 'Волшебный', 'Травяной', 'Боевой', 'Насекомый', 'Земляной']
    },
    {
        name: 'Мисдривус',
        weaknesses: ['Призрачный', 'Тёмный'],
        strength: ['Ядовитый', 'Насекомый', 'Нормальный', 'Боевой']
    },
    {
        name: 'Глайгер',
        weaknesses: ['Ледяной', 'Водный'],
        strength: ['Боевой', 'Ядовитый', 'Насекомый', 'Электрический', 'Земляной']

    },
    {
        name: 'Стиликс',
        weaknesses: ['Огненный', 'Водный', 'Боевой', 'Земляной'],
        strength: ['Нормальный', 'Летающий', 'Психический', 'Насекомый', 'Драконий', 'Стальной', 'Волшебный', 'Каменный', 'Электрический', 'Ядовитый']
    },
]