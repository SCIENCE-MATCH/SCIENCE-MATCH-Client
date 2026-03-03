import useApiClient from "../../../../useApiClient";

const usePostPatchStudent = () => {
  const apiClient = useApiClient();

  const postPatchStudent = async (studentId) => {
    await apiClient
      .patch(`/teacher/student/re-enroll?studentId=${studentId}`)
      .then(() => {
        return true;
      })
      .catch((err) => {
        console.error(err);
        return false;
      });
  };

  return { postPatchStudent };
};

export default usePostPatchStudent;
