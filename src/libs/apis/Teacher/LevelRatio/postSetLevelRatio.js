import useApiClient from "../../../useApiClient";
const usePostSetRatios = () => {
  const apiClient = useApiClient();

  const postSetRatios = async (ratios) => {
    await apiClient
      .post(`/teacher/level`, ratios)
      .then()
      .catch((err) => console.error(err));
  };

  return { postSetRatios };
};

export default usePostSetRatios;
