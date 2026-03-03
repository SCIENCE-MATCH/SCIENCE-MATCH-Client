import useApiClient from "../../../../useApiClient";

const usePostRegisterStudent = () => {
  const apiClient = useApiClient();

  const postRegisterStudent = async (grade, name, parentNum, phoneNum) => {
    return await apiClient
      .post(`/teacher/student/create`, {
        grade,
        name,
        parentNum,
        phoneNum,
      })
      .then(() => {
        return 1;
      })
      .catch((err) => {
        if (err.response?.status === 409 || err.response?.data?.code === "409") {
          return 3;
        }
        return 2;
      });
  };

  return { postRegisterStudent };
};

export default usePostRegisterStudent;
