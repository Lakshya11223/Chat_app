export const AuthImagePattern = () => {

    const imageurl=[
        'https://media.istockphoto.com/id/664572810/photo/portrait-of-a-young-man.webp?a=1&b=1&s=612x612&w=0&k=20&c=UymJSCjroZRuAYnNWgknlGcRKdC9IaouxGVLFQV4lWQ=',
        'https://media.istockphoto.com/id/1315976553/photo/portrait-of-a-smiling-man-of-indian-origin.webp?a=1&b=1&s=612x612&w=0&k=20&c=q3XnkehXZShGGerEGnuMNkZtennMr7Jb5d67evwJDg4=',
        'https://media.istockphoto.com/id/1179420343/photo/smiling-man-outdoors-in-the-city.webp?a=1&b=1&s=612x612&w=0&k=20&c=SauYdpu5BjTFGowd-urj9fe_pWNMDvz0WhkOac2wYtM=',
        'https://media.istockphoto.com/id/1212177440/photo/portrait-of-a-happy-man-of-indian-origin.jpg?s=612x612&w=0&k=20&c=T-hCGhKTZWd3lUk6XugDdCs-n-yV_blogAKgdhAqmBI=',
        'https://media.istockphoto.com/id/523918603/photo/business-man-portrait.jpg?s=612x612&w=0&k=20&c=N9VCO2fGiQemF2Ixi3dNj2ibJ5Z5o7BYks_PQOtfSoo=',
        'https://media.istockphoto.com/id/2202472214/photo/male-entrepreneur-with-arms-crossed-posing-on-white-background.jpg?s=612x612&w=0&k=20&c=xRzZDUJKB_aI1QWhAuzYWXKf6mzVsCNa7-14UeaKqAE=',
        'https://media.istockphoto.com/id/958063740/photo/portrait-of-happy-young-man.jpg?s=612x612&w=0&k=20&c=9_uARewVMqr8xVqYknPoQECBOchMzfLTdi5DwixeT8w=',
        'https://media.istockphoto.com/id/524540628/photo/casual-business-man.jpg?s=612x612&w=0&k=20&c=-kzYjruvYLgH-2RJrocZODsuqkJqHWzWqViW1nmmA2Q=',
        'https://media.istockphoto.com/id/1217912925/photo/casual-man-standing-on-white-background-stock-photo.jpg?s=612x612&w=0&k=20&c=wp40qE6Mu_y0B11F-C_h3UtYZbGttSwlRWt5ldv_dVw=',
    ]

  return (
    <div className="flex flex-col h-full items-center justify-center p-10">
        <h1 className='text-3xl pb-10 font-medium'>Join Our Community</h1>     
      <div className="w-full max-w-md text-center">
        
        <div className="grid grid-cols-3 gap-4">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              // Each square in the grid
              className={`aspect-square rounded-2xl bg-indigo-500/10 ${
                // Apply a pulse animation to every other square
                i % 2 === 0 ? "animate-pulse" : ""
              }`}
              
            >
                <img
                    src={imageurl[i]} 
                    className="w-full h-full object-cover overflow-hidden"
                    alt="Just images" 
                />
            </div>
            
          ))}
        </div>
      </div>
      <p className="text-xl pt-4">We are here to produce , to renowate ,to cerate a diffrence</p>
    </div>
   
  );
};