import styles from './CommonSerchBar.module.scss'

function CommonSerchBar() {
  return (
    <div className={styles.serchBar}>
        <div className={styles.serchBar__serch}>
            <input type="text" placeholder='찾으실 이미지를 검색하세요' className={styles.serchBar__serch__input}></input>
            <img src="src/assets/icons/icon-search.svg" alt=""/>
        </div>
    </div>
  )
}

export default CommonSerchBar