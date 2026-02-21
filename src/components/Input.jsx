
// const Input = ({ label, register, name, errors, ...rest }) => {
//   return (
//     <div className="flex flex-col gap-3">
//       <label className="text-lg font-medium">{label}</label>

//       <input
//         {...register(name)}
//         {...rest}
//         className="
//           border border-[#DEE2E6] rounded-lg text-[#868E96] p-3
//           outline-none focus:outline-none
//           focus:ring-0 focus:ring-offset-0
//           focus:border-[#DEE2E6]
//           shadow-none focus:shadow-none
//         "
//       />

//       {errors[name] && (
//         <p className="text-red-500 text-sm">{errors[name].message}</p>
//       )}
//     </div>
//   );
// };

// export default Input;



const Input = ({ label, register, name, errors, icon, ...rest }) => {

  return (
    <div className="w-full">
   
      <div className="relative w-full">
        <input
          {...register(name)}
          {...rest}
          placeholder=" "
          className="
            peer w-full rounded-lg
            px-3 pr-10 py-3 lg:py-4
            text-xs lg:text-sm xl:text-base
            text-gray-900
            border border-[#DEE2E6]
            bg-white
            focus:outline-none focus:border-[#155F38]
          "
        />

    
        {icon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            {icon}
          </div>
        )}

        <label
          className="
            absolute left-3 top-1/2 -translate-y-1/2
            bg-white px-1
            text-xs lg:text-sm xl:text-base
            text-[#868E96]
            pointer-events-none
            transition-all duration-200

            peer-placeholder-shown:top-1/2
            peer-placeholder-shown:-translate-y-1/2

            peer-focus:top-0
            peer-focus:-translate-y-1/2
            peer-focus:text-[#155F38]

            peer-not-placeholder-shown:top-0
            peer-not-placeholder-shown:-translate-y-1/2
            peer-not-placeholder-shown:text-[#155F38]
          "
        >
          {label}
        </label>
      </div>

      <div className="mt-2">
        {errors?.[name] && (
          <p className="text-xs text-red-500">
            {errors[name].message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Input;

