import { getAssetUrl } from '../config/assets';

export const answerBooks = [
    { title: 'Soul Winning & Discipleship', description: 'Comprehensive guide to evangelism.', pdf: getAssetUrl('downloads/answers/01-soul-winning-discipleship.pdf') },
    { title: 'Proofs of Christ, The Bible, God', description: 'Apologetics and evidence for faith.', pdf: getAssetUrl('downloads/answers/02-proofs-of-christ.pdf') },
    { title: 'Church Issues', description: 'Biblical answers to church questions.', pdf: getAssetUrl('downloads/answers/03-church-issues.pdf') },
    { title: 'Christian Living', description: 'Practical guidance for daily life.', pdf: getAssetUrl('downloads/answers/04-christian-living.pdf') },
    { title: 'False Doctrines Refuted', description: 'Biblical responses to false teachings.', pdf: getAssetUrl('downloads/answers/05-false-doctrines-refuted.pdf') },
    { title: 'False Religions', description: 'Understanding world religions.', pdf: getAssetUrl('downloads/answers/06-false-religions.pdf') },
    { title: 'Important Sermons', description: 'Essential sermon topics.', pdf: getAssetUrl('downloads/answers/07-important-sermons.pdf') },
];

export const studyGuides = [
    { title: 'Lessons on Tongues', description: 'Eleven Bible-based lessons on tongues by Pastor Ted Speer.', image: '/covers/resources/books/lessons-on-tongues.png', pdf: getAssetUrl('downloads/resources/books/lessons-on-tongues.pdf') },
    { title: 'ABCs of Christian Growth', description: 'Foundational principles.', image: '/covers/resources/books/abcs-of-christian-growth.png', pdf: getAssetUrl('downloads/resources/books/abcs-of-christian-growth.pdf') },
    { title: 'ABCs of Christian Maturity', description: 'Advanced principles.', image: '/covers/resources/books/abcs-of-christian-maturity.png', pdf: getAssetUrl('downloads/resources/books/abcs-of-christian-maturity.pdf') },
    { title: 'Know Your Bible Better', description: 'Study guide to Scripture.', image: '/covers/resources/books/know-your-bible-better.png', pdf: getAssetUrl('downloads/resources/books/know-your-bible-better.pdf') },
    { title: 'Raising Prince', description: 'Biblical parenting.', image: '/covers/resources/books/raising-prince.png', pdf: getAssetUrl('downloads/resources/books/raising-prince.pdf') },
];

// Add confirmed books here. Leave pdf null until its permanent AWS URL is ready.
// { id: 'stable-book-id', title: 'Book title', author: '', description: '',
//   image: null, pdf: null }
export const additionalBooks = [
    {
        id: 'first-timothy-john-wilkerson',
        title: 'First Timothy',
        author: 'John Wilkerson',
        image: getAssetUrl('downloads/books/covers/first_timothy_john_wilkerson_cover.jpg'),
        pdf: getAssetUrl('downloads/books/first_timothy_john_wilkerson.pdf'),
    },
    {
        id: 'starting-a-church',
        title: 'Starting a Church',
        author: 'Rick Martin',
        image: getAssetUrl('downloads/books/covers/starting_church_cover.jpg'),
        pdf: getAssetUrl('downloads/books/StartingChurch_entire.pdf'),
    },
];
