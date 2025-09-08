import logoimg from './assets/more/logo1.png'

const Header = () => {
  return (
    <div className='bg-[url(./assets/more/15.jpg)] h-28 bg-cover bg-center flex items-center gap-4 px-4 justify-center'>
        <img src={logoimg} alt="Logo" className='size-20'/>
        <h1 className='custom-hand text-white text-5xl'>Espresso Emporium</h1>
    </div>
  )
}

export default Header