import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className='flex justify-between items-center bg-gradient-to-b bg-gradient-to-b from-[#2c1f3a] via-[#37254d] to-[#1f162b] text-white'>
      <Link to='/'>
        <h1 className='font-bold text-2xl'>MyShop</h1>
      </Link>

      <ul className='flex gap-6 text-xl'>
        <Link to='/products'>{t('products')}</Link>
        <Link to='/admin'>{t('admin')}</Link>
      </ul>

      <div className='flex gap-4 items-center'>
        <button className='border-2 border-white rounded-xl py-2 px-6'>
          {t('login')}
        </button>
        <select onChange={changeLanguage} value={i18n.language}
          className='bg-transparent border-2 border-white text-white'
        >
          <option value="en">English</option>
          <option value="ru">Russian</option>
          <option value="uz">Uzbek</option>
        </select>
      </div>
    </div>

  )

}

export default Navbar