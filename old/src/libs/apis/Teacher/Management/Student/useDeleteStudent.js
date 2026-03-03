import useApiClient from "../../../../useApiClient";

const useDeleteStudent = () => {
  const apiClient = useApiClient();

  const deleteStudent = async (phoneNum) => {
    await apiClient
      .delete(`/teacher/student/delete?phoneNum=${phoneNum}`)
      .then(() => {
        return true;
      })
      .catch((err) => {
        console.error(err);
        return false;
      });
  };

  return { deleteStudent };
};

export default useDeleteStudent;
