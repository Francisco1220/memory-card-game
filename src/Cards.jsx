import { useState, useEffect } from 'react'

function Cards ({finalUrls, cardClicked, setCardClicked, score, setScore, bestScore, setBestScore}) {
    
    // Convert finalUrls object to array
       const urlKeysArr = Object.keys(finalUrls);
       const [keysArr, setKeysArr] = useState([]);

    // Randomise order of array
    function randomiseOrder(array) {
      for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }

      return array;
    }
    

    // When game over, check is last score is greater than best score
    function checkBestScore (lastScore) {
        if (lastScore > bestScore) {
            setBestScore(lastScore);
        } else {
            return;
        }
    }

    function handleClick (e) {
        if (cardClicked.includes(`${e.currentTarget.id}`)) {
            checkBestScore(score);
            setCardClicked([]);
            setScore(0);
        } else {
            setCardClicked([...cardClicked, e.currentTarget.id]);
            setScore(prev => prev + 1);
        }
    }
    
    useEffect (() => {
        const array = randomiseOrder(urlKeysArr);
        setKeysArr(array);
    }, [finalUrls, cardClicked])

    return (
        <>
            {keysArr.map((key) => (
                <div className="card" id={key} key={key} onClick={handleClick}>
                    <img src={finalUrls[key]}/>
                </div>
            ))}
        </>
    );
}

export default Cards;