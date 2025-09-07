export default function Register() {
  return (
    <div className="container min-h-screen mx-auto flex justify-center items-center">
      <div
        id="LoginForm"
        className="flex flex-col bg-white rounded-[30px] gap-[30px] p-[50px] max-w-[500px] w-full"
      >
        <div className="flex justify-center">
          <a href="signin.html">
            <img src="img/logo.svg" alt="logo" />
          </a>
        </div>
        <div className="flex flex-col gap-5">
          <div>
            <h1 className="font-bold text-[22px] leading-[33px] mb-[3px]">
              Add New User
            </h1>
            <p className="text-taskia-grey text-sm leading-[21px]">
              Manage daily task easily
            </p>
          </div>
          <hr className="text-taskia-background-grey" />
          <form className="flex flex-col gap-[30px]" id="userForm">
            <div>
              <label htmlFor="username" className="font-semibold">
                Username
              </label>
              <div className="flex items-center p-[12px_16px] rounded-full border border-taskia-background-grey mt-[6px] focus-within:ring-2 focus-within:ring-taskia-purple">
                <div className="mr-[10px] w-6 h-6 flex items-center justify-center">
                  <img src="img/icons/profile-circle.svg" alt="icon" />
                </div>
                <input
                  type="text"
                  className="font-semibold placeholder:text-taskia-grey placeholder:font-normal focus:outline-none w-full "
                  placeholder="Type your username"
                  id="username"
                  name="username"
                  required=""
                />
              </div>
            </div>
            <button
              type="submit"
              className="flex gap-[10px] justify-center items-center text-white p-[12px_16px] h-12 font-semibold bg-gradient-to-b from-[#977FFF] to-[#6F4FFF] rounded-full w-full border border-taskia-background-grey"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
