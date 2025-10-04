import useApiClient from "../../../useApiClient";

const useDeleteChapter = () => {
  const apiClient = useApiClient();

  const deleteChapter = async (deleteTargetId) => {
    await apiClient
      .delete(`/admin/chapter?chapterId=${deleteTargetId}`)
      .then()
      .catch((err) => console.error(err));
  };

  return { deleteChapter };
};

export default useDeleteChapter;
