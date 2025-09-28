import { useState } from "react";
import { useRecoilValue } from "recoil";
import { imageData } from "@/recoil/selectors/imageSelectors"
import CommonHeader from "@components/common/header/CommonHeader";
import CommonSerchBar from "@components/common/serchBar/CommonSerchBar";
import CommonNav from "@components/common/navigation/CommonNav";
import CommonFooter from "@components/common/footer/CommonFooter";
import Card from "./components/Card";
// css
import styles from "./styles/index.module.scss";

// 타입 정리
import { CardDTO } from "./types/card";


function Index() {
  const storeImage = useRecoilValue(imageData)
  const [imgData, setImgData] = useState<CardDTO[]>([]); // 초기값 빈 배열
  
  // const getData = async () => {
  //   const API_URL = "https://api.unsplash.com/search/photos";
  //   const API_KEY = "qzIhMsh2kCDx_H33GIO9fHeiB5CBWzFFSsB7YT_5KYM";
  //   const PER_PAGE = 30;

  //   const searchValue = "full";
  //   const pageValue = 1; // 안정적으로 1페이지로

  //   try {
  //     const res = await axios.get(
  //       `${API_URL}?query=${searchValue}&client_id=${API_KEY}&page=${pageValue}&per_page=${PER_PAGE}`
  //     );

  //     if (res.status === 200) {
  //       setImgUrls(res.data.results);
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };



  const CARD_LIST = storeImage?.data.results.map((card: CardDTO) => {
    return <Card data={card} key={card.id} />; // id를 key로
  });

  return (
    <div className={styles.page}>
      <CommonHeader />
      <CommonNav />
      <div className={styles.page__contents}>
        <div className={styles.page__introBox}>
          <div className={styles.wrapper}>
            <span className={styles.wrapper__title}>PotoSplash</span>
            <span className={styles.wrapper__desc}>
              인터넷의 시각 자료 출처 입니다. <br />
              모든 지역에 있는 크리에이터들의 지원을 받습니다.
            </span>
            <CommonSerchBar />
          </div>
        </div>
        <div className={styles.page__imageBox}>{CARD_LIST}</div>
      </div>
      <CommonFooter />
    </div>
  );
}

export default Index;
