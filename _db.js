let games = [
  { id: '1', title: 'The Legend of Zelda: Breath of the Wild', platform: ['Nintendo Switch', 'Wii U'] },
  { id: '2', title: 'God of War', platform: ['PlayStation 4'] },
  { id: '3', title: 'Halo Infinite', platform: ['Xbox Series X', 'PC'] },
  { id: '4', title: 'Cyberpunk 2077', platform: ['PC', 'PlayStation 4', 'Xbox One'] },
  { id: '5', title: 'Animal Crossing: New Horizons', platform: ['Nintendo Switch'] },
]

let reviews = [
  { id: '1', rating: 10, content: 'An absolute masterpiece with breathtaking open-world exploration and innovative gameplay mechanics.', game_id: '1', author_id: '1' },
  { id: '2', rating: 9, content: 'A gripping narrative combined with intense combat sequences makes this a must-play for action fans.', game_id: '2', author_id: '2' },
  { id: '3', rating: 8, content: 'A solid entry in the Halo series with impressive multiplayer modes and a captivating campaign.', game_id: '3', author_id: '3' },
  { id: '4', rating: 7, content: 'Despite its rocky launch, the game offers a rich world and deep RPG elements that are worth exploring.', game_id: '4', author_id: '4' },
  { id: '5', rating: 9, content: 'A charming and relaxing life simulation game that provides endless creativity and fun.', game_id: '5', author_id: '5' },
  { id: '6', rating: 6, content: 'Good game but has several bugs that need to be addressed in future updates.', game_id: '4', author_id: '1' },
  { id: '7', rating: 8, content: 'Great multiplayer experience with friends, though the single-player campaign could be improved.', game_id: '3', author_id: '2' },
  { id: '8', rating: 10, content: 'An innovative and refreshing take on the open-world genre that sets a new standard for future games.', game_id: '1', author_id: '3' },
  { id: '9', rating: 7, content: 'A fun and engaging game but lacks depth in its storyline and character development.', game_id: '2', author_id: '4' },
  { id: '10', rating: 9, content: 'A delightful experience that captures the essence of community and creativity in a virtual world.', game_id: '5', author_id: '5' }
]

let authors = [
  { id: '1', name: 'Alice Johnson', verified: true },
  { id: '2', name: 'Bob Smith', verified: false },
  { id: '3', name: 'Catherine Lee', verified: true },
  { id: '4', name: 'David Brown', verified: false },
  { id: '5', name: 'Eva Green', verified: true },
]

export default { games, reviews, authors }