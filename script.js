const aCard = document.getElementById('card-answer');
const dealBtn = document.getElementById('deal-btn');
const cards = document.querySelectorAll('.card');
const newCardBtn = document.getElementById('new-card-btn');
const qCard = document.getElementById('card-question');

const questions = [
    {
        question: 'What two protocols are found inside of IP?',
        answer: 'UDP and TCP'
    },
    {
        question: 'What is multiplexing?',
        answer: 'sending different data across multiple devices at the same time'
    },
    {
        question: 'What does TCP and UDP stand for?',
        answer: 'Transmission Control Protocol and User Datagram Protocol'
    },
    {
        question: 'What is DHCP and what protocol does it use?',
        answer: 'Dynamic Host Configuration Protocol and it uses a UDP connection'
    },
    {
        question: 'What is FTP and TFTP and what protocol does it use?',
        answer: 'File Transfer Protocol and Trivial File Transfer Protocol FTP uses TCP and TFTP uses a UDP connection'
    },
    {
        question: 'What is HTTP and HTTPS and what protocol does it use?',
        answer: 'Hypertext Transfer Protocol and Hypertext Transfer Protocol Secure and uses a TCP connection'
    },
    {
        question: 'What is SSH and what protocol does it use?',
        answer: 'Secure Shell uses a TCP connection'
    },
    {
        question: 'What is DNS and what protocol does it use?',
        answer: 'Domain Name Service and it uses a UDP connection'
    },
    {
        question: 'What is POP3, IMAP4 and SMTP used for and what protocols do they use?',
        answer: 'Post Office Protocol version 3, Internet Message Access Protocol version 4, Simple Mail Transfer Protocol, they all use TCP connections'
    },
    {
        question: 'What is SMB and CIFS and what protocol do they use',
        answer: 'Server Message Block and Common Internet File System they both use TCP connections'
    },
    {
        question: 'What is LDAP and what protocol does it use?',
        answer: 'Lightweight Directory Access Protocol uses TCP connection'
    },
    {
        question: 'What is RDP and what protocol does it use?',
        answer: 'Remote Desktop Protocol uses a TCP connection'
    },
    {
        question: 'What is Telnet and what protocol does it use?',
        answer: 'Telecommunication Network uses a TCP connection'
    },
    {
        question: 'What port does FTP use?',
        answer: 'TCP port 20 and 21'
    },
    {
        question: 'What port does SSH use?',
        answer: 'TCP port 22'
    },
    {
        question: 'What port does SMTP use?',
        answer: 'TCP port 25'
    },
    {
        question: 'What port does DNS use?',
        answer: 'UDP port 53'
    },
    {
        question: 'What port does DHCP use?',
        answer: 'UDP port 67 and 68'
    },
    {
        question: 'What port does HTTP use?',
        answer: 'TCP port 80'
    },
    {
        question: 'What port does HTTPS use?',
        answer: 'TCP port 443'
    },
    {
        question: 'What port does POP3 use?',
        answer: 'TCP port 110'
    },
    {
        question: 'What port does IMAP4 use?',
        answer: 'TCP port 143'
    },
    {
        question: 'What port does Nbname use?',
        answer: 'UDP port 137'
    },
    {
        question: 'What port does Nbsession use?',
        answer: 'TCP port 139'
    },
    {
        question: 'What port does NetBIOS-less communication use?',
        answer: 'TCP port 445'
    },
    {
        question: 'What port does LDAP use?',
        answer: 'TCP port 445'
    },
    {
        question: 'What port does RDP use?',
        answer: 'TCP port 3389'
    },
    {
        question: 'What 802.11 standard is known as Wi-Fi 5?',
        answer: '802.11ac'
    },
    {
        question: 'What 802.11 standard is known as Wi-Fi 6 or Wi-Fi 6 extended',
        answer: '802.11ax'
    },
    {
        question: 'What 802.11 standard is known as Wi-Fi 7',
        answer: '802.11be'
    },
    {
        question: 'What 3 frequencies do W-Fi networks typically run at?',
        answer: '2.4GHz, 5GHz, and 6 GHz'
    },
];



let randomIndex;
let previousIndexArray = [];
let newIndex;

//function to get a random index that hasnt been used
const getRandomUnusedIndex = () => {
    const qLength = questions.length;

    if (previousIndexArray.length === qLength) {
        previousIndexArray = [];
    }

    do {
        newIndex = Math.floor(Math.random() * qLength);
    } while (previousIndexArray.includes(newIndex));

    previousIndexArray.push(newIndex);

    return newIndex;
};

//function to show question on qCard
const question = () => {
    getRandomUnusedIndex();
    aCard.innerText = '';
    qCard.innerText = questions[newIndex].question;
};

//function to show answer on aCard
const answer = () => {
    aCard.innerText = questions[newIndex].answer;
    qArray.push[newIndex];
};

//Event Listeners

//show answer when clicking answer card
aCard.addEventListener('click', () => {
    answer();
});

//show a new question on qCard
newCardBtn.addEventListener('click', () => {
    question();
});

//show cards
dealBtn.addEventListener('click', () => {
    dealBtn.style.display = 'none';
    cards.forEach(card => {
        card.style.display = 'block';
    });
    newCardBtn.style.display = 'block';
});