import Logo from "@/assets/Logo.png";


const Footer =()=> {
  return (
    <footer className="bg-primary-100 py-16">
      <div className="justify-content mx-auto w-5/6 gap-16 md:flex">
      <div className="mt-16 basis-1/2 md:mt-0">
   <img alt="logo" src={Logo}/>
   <p className="my-5">
    Lorem vitea ut augue auctor faucibus eget eeget ut libero,purus et arcu massa disctum condimentum. Augue scelerisque orci ut habitant laoreet. Iaculis tristique.
   </p>
   <p>Evogym All Rights Reserved</p>
      </div>
      <div className="mt-16 basis-1/4 md:mt-0">
      <h4 className="font-bold">Links</h4>
      <p className="my-5">Massa orci senectus</p>
      <p className="my-5">Et gravida id et etiam</p>
      <p>Ullamcorper vivamus</p>
      </div>
      <div className="mt-16 basis-1/4 md:mt-0">
      <h4 className="font-bold">Contact</h4>
      <p className="my-5">No 1 Eyiowuawi Street Shomolu Lagos.</p>
      <p className="my-5">(+234)81-4503-0803</p>
      </div>
      </div>

    </footer>
  )
}

export default Footer;