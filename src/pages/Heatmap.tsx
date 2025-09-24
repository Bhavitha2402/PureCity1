import React from 'react';

const Rewards: React.FC = () => {
  const rewards = [
    { id: 1, title: 'Reported a complaint to GHMC', points: 50, status: 'Completed' },
    { id: 2, title: 'Sold recyclable plastic bottles', points: 30, status: 'Completed' },
    { id: 3, title: 'Recycled paper drop-off', points: 20, status: 'Pending' },
  ];

  const balance = rewards.reduce((s, r) => s + r.points, 0);

  return (
    <div className="min-h-screen p-6 pb-20">
      <div className="max-w-md mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Rewards</h1>
          <p className="text-muted-foreground">Earn rewards by helping keep your city clean</p>
        </div>

        {/* Balance */}
        <div className="p-6 rounded-xl border shadow bg-white/60">
          <p className="text-gray-600">Total Points Earned</p>
          <h2 className="text-4xl font-extrabold">{balance}</h2>
        </div>

        {/* Rewards Activity */}
        <section>
          <h2 className="text-xl font-semibold mb-3">Your Rewards Activity</h2>
          <div className="space-y-3">
            {rewards.map((r) => (
              <div
                key={r.id}
                className="p-4 border rounded-lg flex justify-between items-center bg-white/60"
              >
                <div>
                  <div className="font-medium">{r.title}</div>
                  <div className="text-sm text-gray-500">Status: {r.status}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold">{r.points} pts</div>
                  <button className="mt-2 px-3 py-1 border rounded text-sm">View</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Marketplace */}
        <section>
          <h2 className="text-xl font-semibold mb-3">Sell / Buy Recyclables</h2>
          <p className="text-sm text-gray-600 mb-4">
            List recyclable items for sale or browse available items to buy.
          </p>
          <div className="grid grid-cols-1 gap-4">
            {/* Sell */}
            <div className="p-4 border rounded-lg bg-white/60">
              <div className="font-medium">Sell an item</div>
              <form className="mt-3 space-y-2">
                <input placeholder="Item name" className="w-full p-2 border rounded" />
                <input placeholder="Quantity / Weight" className="w-full p-2 border rounded" />
                <input placeholder="Price" className="w-full p-2 border rounded" />
                <button className="mt-2 px-4 py-2 border rounded">List Item</button>
              </form>
            </div>

            {/* Buy */}
            <div className="p-4 border rounded-lg bg-white/60">
              <div className="font-medium">Browse items</div>
              <div className="mt-3 space-y-2">
                <div className="p-2 border rounded flex justify-between">
                  <div>Plastic bottles (5kg)</div>
                  <div>₹200</div>
                </div>
                <div className="p-2 border rounded flex justify-between">
                  <div>Old newspapers (10kg)</div>
                  <div>₹150</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Complaints */}
        {/* <section>
          <h2 className="text-xl font-semibold mb-3">Issue Complaint to GHMC</h2>
          <p className="text-sm text-gray-600 mb-4">
            Submit complaints about waste issues and earn points once verified.
          </p>
          <form className="space-y-2 max-w-md">
            <input placeholder="Title" className="w-full p-2 border rounded" />
            <textarea
              placeholder="Describe the issue"
              className="w-full p-2 border rounded"
              rows={4}
            />
            <button className="px-4 py-2 border rounded">Submit Issue</button>
          </form>
        
        </section> */}
      </div>
    </div>
  );
};

export default Rewards;
