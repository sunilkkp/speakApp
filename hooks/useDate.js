import { useState, useEffect } from 'react';
import moment from 'moment';

    const useDate = () => {     
        let isMounted = true;
        const finddate = moment().utcOffset('+05:30').format('YYYY-MM-DD');
        const [currentdate, setCurrentdate] = useState(finddate);
       
        useEffect(() => {
            if (isMounted) {
                setCurrentdate(currentdate)
            }
            return () => (isMounted = false);
        },[]);

        return { currentdate, setCurrentdate};
    }

export default useDate