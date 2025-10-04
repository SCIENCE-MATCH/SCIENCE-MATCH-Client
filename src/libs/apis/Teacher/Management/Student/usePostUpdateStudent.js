import useApiClient from "../../../../useApiClient";

const usePostUpdateStudent = () => {
  const apiClient = useApiClient();

  const postUpdateStudent = async (grade, name, parentNum, phoneNum) => {
    await apiClient
      .post(`/teacher/student/update`, {
        grade: grade,
        name: name,
        parentNum: parentNum,
        phoneNum: phoneNum,
      })
      .then(() => {
        return true;
      })
      .catch((err) => {
        console.error(err);
        return false;
      });
  };

  return { postUpdateStudent };
};

export default usePostUpdateStudent;
