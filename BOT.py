import asyncio
from aiogram import Bot, Dispatcher, types
from aiogram.types import WebAppInfo
# !!! ИСПРАВЛЕНИЕ: Импорт Command из aiogram.filters !!!
from aiogram.filters import Command
from aiogram.utils.keyboard import InlineKeyboardBuilder

# !!! ЗАМЕНИТЕ ЭТО СВОИМ ТОКЕНОМ !!!
BOT_TOKEN = "8299818770:AAEq964H4MYqhQ0r2cNtYXeKmdoi85NY6i8"

# !!! ЗАМЕНИТЕ ЭТО URL ВАШЕГО ХОСТИНГА !!!
WEB_APP_URL = "https://4e484bb8-ddbc-4062-ac72-e87aa17ce3d1.tunnel4.com"


async def start_command(message: types.Message):
    """
    Обработчик команды /start.
    Создает кнопку, которая запускает Mini App.
    """

    # 1. Создаем объект WebAppInfo с нашим URL
    web_app_info = WebAppInfo(url=WEB_APP_URL)

    # 2. Создаем клавиатуру с кнопкой Web App
    builder = InlineKeyboardBuilder()
    builder.button(
        text="⚔️ Открыть Dota Builds Mini App",
        web_app=web_app_info  # Прикрепляем WebAppInfo к кнопке
    )

    # 3. Отправляем сообщение с кнопкой
    await message.answer(
        "Добро пожаловать в 'Dota 2 Pro Builds'! Нажмите кнопку, чтобы найти героя и его сборку.",
        reply_markup=builder.as_markup()
    )


async def main():
    bot = Bot(token=BOT_TOKEN)
    # Примечание: Для продакшена лучше использовать MemoryStorage для Dispatcher
    dp = Dispatcher()

    # Регистрируем обработчик для команды /start
    # !!! ИСПРАВЛЕНИЕ: Используем просто Command("start") !!!
    dp.message.register(start_command, Command("start"))

    # Запуск бота
    await dp.start_polling(bot)


if __name__ == "__main__":
    print("Бот запущен...")
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("Бот остановлен.")