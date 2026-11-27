function AdviceText ({text, error, loading}){
    return(
        <>
             <p className={`text-xl text-Blue-200 font-semibold sm:text-2xl sm:w-90 sm:self-center
             ${error ? "text-red-300" : "text-Blue-200"}`}>"
             {loading ? "Loading..." : 
              error ? "Advice can't be loaded":
              text}"</p>
             
        </>
    )
}

export default AdviceText;