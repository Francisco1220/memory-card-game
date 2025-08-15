import { useState, useEffect } from 'react'

function Cards ({finalUrls}) {

    const [cardClicked, setCardClicked] = useState([]);
    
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

    function handleClick (e) {
        setCardClicked([...cardClicked, e.currentTarget.id]);
        console.log(cardClicked);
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