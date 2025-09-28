import { selector } from "recoil";
import { pageState } from "../atoms/pageState";
import axios from "axios";
import { serchState } from "../atoms/searchState";
const API_URL = "https://api.unsplash.com/search/photos";
const API_KEY = "qzIhMsh2kCDx_H33GIO9fHeiB5CBWzFFSsB7YT_5KYM";
const PER_PAGE = 30;
export const imageData = selector({
  key: "imageData",
  get: async ({ get }) => {
    const searchValue = get(serchState)
    const pageValue = get(pageState)

    // API 호출

    try {
      const res = await axios.get(
        `${API_URL}?query=${searchValue}&client_id=${API_KEY}&page=${pageValue}&per_page=${PER_PAGE}`
      );
      console.log(res);
      return res;
    } catch (err) {
      console.log(err);
    }
  },
});
