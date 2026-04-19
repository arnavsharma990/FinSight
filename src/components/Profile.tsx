import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { User, FileText, Calendar, Clock, CheckCircle2, AlertCircle, Mail, Shield } from 'lucide-react';
import { handleFirestoreError, OperationType } from '../lib/firestore-error';

export default function Profile() {
  const { user } = useAuth();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'history'>('profile');

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;
      try {
        const q = query(
          collection(db, 'analyses'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setHistory(data);
      } catch (error) {
        console.error("Error fetching history:", error);
        setError("Failed to load history. Please try again later.");
        handleFirestoreError(error, OperationType.LIST, 'analyses');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-muted-foreground">Please sign in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex border-b mb-8">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'profile' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
        >
          Profile Details
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'history' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
        >
          Analysis History
        </button>
      </div>

      {activeTab === 'profile' && (
        <div className="space-y-6">
          <div className="bg-card border rounded-xl p-8 shadow-sm flex items-center gap-6">
            {user.photoURL ? (
              <img src={user.photoURL} alt="Avatar" className="w-24 h-24 rounded-full border-4 border-background shadow-md" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <User className="w-12 h-12" />
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold mb-2">{user.displayName || 'User'}</h1>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <div className="bg-card border rounded-xl p-8 shadow-sm">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Account Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                  <Mail className="w-4 h-4" />
                  Email Status
                </label>
                <div className="font-medium flex items-center gap-2">
                  {user.emailVerified ? (
                    <span className="text-green-600 flex items-center gap-1.5 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-md">
                      <CheckCircle2 className="w-4 h-4"/> Verified
                    </span>
                  ) : (
                    <span className="text-yellow-600 flex items-center gap-1.5 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1.5 rounded-md">
                      <AlertCircle className="w-4 h-4"/> Unverified
                    </span>
                  )}
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Account Provider</label>
                <div className="font-medium capitalize bg-muted/50 px-4 py-2 rounded-md inline-block">
                  {user.providerData[0]?.providerId?.split('.')[0] || 'Email'}
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">User ID</label>
                <div className="font-mono text-xs bg-muted/50 px-4 py-2 rounded-md inline-block truncate max-w-full">
                  {user.uid}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            Analysis History
          </h2>

          {error && (
            <div className="bg-destructive/10 text-destructive p-4 rounded-xl mb-6">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : history.length === 0 && !error ? (
            <div className="bg-card border rounded-xl p-12 text-center text-muted-foreground">
              <p>No analysis history found. Upload a balance sheet to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((item) => (
                <div key={item.id} className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">Financial Analysis</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(item.createdAt?.toDate?.() || item.createdAt).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {new Date(item.createdAt?.toDate?.() || item.createdAt).toLocaleTimeString()}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-primary">Years Analyzed: {item.analysis?.length || 0}</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{item.projections}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
